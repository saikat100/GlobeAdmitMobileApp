import React, { useEffect, useMemo, useState } from 'react';
import { FlatList, Pressable, RefreshControl, Text, View, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LayoutGrid, SlidersHorizontal, Star, X } from 'lucide-react-native';
import { useDebounce } from '../../hooks/useDebounce';
import { usePaginatedList } from '../../hooks/usePaginatedList';
import { useApi } from '../../hooks/useApi';
import { getServices } from '../../api/service.api';
import { getCategories } from '../../api/category.api';
import { ServiceCard } from '../../components/service/ServiceCard';
import { SearchBar } from '../../components/ui/SearchBar';
import { Chip } from '../../components/ui/Chip';
import { Input } from '../../components/ui/Input';
import { BottomSheet } from '../../components/ui/BottomSheet';
import { Button } from '../../components/ui/Button';
import { SkeletonCard } from '../../components/ui/Skeleton';
import { EmptyState } from '../../components/ui/EmptyState';
import { colors } from '../../lib/theme';
import type { ServiceCategory } from '../../types';
import type { TabScreenProps } from '../../navigation/types';

const SORT_OPTIONS = [
  { value: 'latest', label: 'Latest' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Highest Rated' },
];

// The API only accepts sortBy=price|rating|createdAt + a separate sortOrder
// — it has no "latest"/"price_asc"/"price_desc" concept. Maps the UI's
// combined sort choice to those two params (mirrors the web app's mapping).
// 'latest' omits both, falling back to the API's own default (createdAt desc).
const SORT_API_MAP: Record<string, { sortBy?: string; sortOrder?: string }> = {
  latest: {},
  price_asc: { sortBy: 'price', sortOrder: 'asc' },
  price_desc: { sortBy: 'price', sortOrder: 'desc' },
  rating: { sortBy: 'rating', sortOrder: 'desc' },
};

const GAP = 12;

export default function ServicesScreen({ navigation, route }: TabScreenProps<'Services'>) {
  const { width } = useWindowDimensions();
  const cardWidth = (width - 20 * 2 - GAP) / 2;

  const [search, setSearch] = useState(route.params?.search ?? '');
  const [categoryId, setCategoryId] = useState<number | undefined>(route.params?.categoryId);
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [rating, setRating] = useState<number | undefined>(undefined);
  const [sortBy, setSortBy] = useState('latest');
  const [filterOpen, setFilterOpen] = useState(false);
  const debouncedSearch = useDebounce(search, 400);

  useEffect(() => {
    if (route.params?.categoryId !== undefined) setCategoryId(route.params.categoryId);
    if (route.params?.search !== undefined) setSearch(route.params.search);
  }, [route.params]);

  const { data: categoriesData } = useApi<ServiceCategory[]>(getCategories, { immediate: true });
  const categories = Array.isArray(categoriesData) ? categoriesData : [];

  const { items, loading, loadingMore, refreshing, error, refresh, loadMore } = usePaginatedList(
    page =>
      getServices({
        page,
        limit: 10,
        search: debouncedSearch || undefined,
        categoryId: categoryId !== undefined ? String(categoryId) : undefined,
        minPrice: minPrice || undefined,
        maxPrice: maxPrice || undefined,
        rating: rating ? String(rating) : undefined,
        ...SORT_API_MAP[sortBy],
      }),
    [debouncedSearch, categoryId, minPrice, maxPrice, rating, sortBy],
  );

  const hasActiveFilters = categoryId !== undefined || !!minPrice || !!maxPrice || !!rating || sortBy !== 'latest';

  const resetFilters = () => {
    setCategoryId(undefined);
    setMinPrice('');
    setMaxPrice('');
    setRating(undefined);
    setSortBy('latest');
  };

  const selectedCategoryName = useMemo(
    () => categories.find(c => c.id === categoryId)?.name,
    [categories, categoryId],
  );

  return (
    <SafeAreaView edges={['top']} className="flex-1 bg-slate-50">
      <View className="px-5 pt-4 pb-3 gap-3">
        <Text className="text-2xl font-extrabold text-slate-900">Services</Text>
        <SearchBar value={search} onChangeText={setSearch} onClear={() => setSearch('')} placeholder="Search services..." />
        <View className="flex-row items-center justify-between">
          <Button
            variant="outline"
            size="sm"
            leftIcon={<SlidersHorizontal size={14} color={colors.slate[700]} />}
            onPress={() => setFilterOpen(true)}>
            {hasActiveFilters ? `Filters${selectedCategoryName ? ` · ${selectedCategoryName}` : ''}` : 'Filters'}
          </Button>
          {hasActiveFilters ? (
            <Button variant="ghostNeutral" size="sm" onPress={resetFilters} rightIcon={<X size={13} color={colors.slate[500]} />}>
              Clear
            </Button>
          ) : null}
        </View>
      </View>

      {loading ? (
        <View className="flex-row flex-wrap gap-3 px-5">
          {Array.from({ length: 4 }).map((_, i) => (
            <View key={i} style={{ width: cardWidth }}>
              <SkeletonCard />
            </View>
          ))}
        </View>
      ) : (
        <FlatList
          data={items}
          key={cardWidth}
          keyExtractor={item => String(item.id)}
          numColumns={2}
          columnWrapperStyle={{ gap: GAP }}
          contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 24, gap: GAP }}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={refresh} tintColor={colors.primary[600]} />}
          onEndReachedThreshold={0.4}
          onEndReached={loadMore}
          ListEmptyComponent={
            <EmptyState
              icon={<LayoutGrid size={28} color={colors.slate[300]} />}
              title="No services found"
              subtitle={error ?? "We couldn't find any services matching your criteria."}
              actionLabel={hasActiveFilters ? 'Clear Filters' : undefined}
              onAction={resetFilters}
            />
          }
          ListFooterComponent={loadingMore ? <ActivityFooter /> : undefined}
          renderItem={({ item }) => (
            <ServiceCard
              service={item}
              width={cardWidth}
              onPress={() => navigation.navigate('ServiceDetail', { slug: item.slug })}
            />
          )}
        />
      )}

      <BottomSheet visible={filterOpen} onClose={() => setFilterOpen(false)} title="Filters">
        <Text className="text-sm font-semibold text-slate-800 mb-2.5">Category</Text>
        <View className="flex-row flex-wrap gap-2 mb-5">
          <Chip label="All" selected={categoryId === undefined} onPress={() => setCategoryId(undefined)} />
          {categories.map(cat => (
            <Chip key={cat.id} label={cat.name} selected={categoryId === cat.id} onPress={() => setCategoryId(cat.id)} />
          ))}
        </View>

        <Text className="text-sm font-semibold text-slate-800 mb-2.5">Price Range</Text>
        <View className="flex-row gap-3 mb-5">
          <Input containerClassName="flex-1" placeholder="Min" keyboardType="numeric" value={minPrice} onChangeText={setMinPrice} />
          <Input containerClassName="flex-1" placeholder="Max" keyboardType="numeric" value={maxPrice} onChangeText={setMaxPrice} />
        </View>

        <Text className="text-sm font-semibold text-slate-800 mb-2.5">Minimum Rating</Text>
        <View className="flex-row gap-2 mb-5">
          {[1, 2, 3, 4, 5].map(star => (
            <Pressable key={star} onPress={() => setRating(rating === star ? undefined : star)} hitSlop={4}>
              <Star size={26} color={colors.amber[500]} fill={(rating ?? 0) >= star ? colors.amber[500] : 'transparent'} />
            </Pressable>
          ))}
        </View>

        <Text className="text-sm font-semibold text-slate-800 mb-2.5">Sort By</Text>
        <View className="flex-row flex-wrap gap-2 mb-2">
          {SORT_OPTIONS.map(opt => (
            <Chip key={opt.value} label={opt.label} selected={sortBy === opt.value} onPress={() => setSortBy(opt.value)} />
          ))}
        </View>

        <Button variant="outline" fullWidth className="mt-4" onPress={resetFilters} leftIcon={<X size={14} color={colors.slate[700]} />}>
          Clear Filters
        </Button>
        <Button fullWidth className="mt-2.5" onPress={() => setFilterOpen(false)}>
          Show Results
        </Button>
      </BottomSheet>
    </SafeAreaView>
  );
}

function ActivityFooter() {
  return (
    <View className="py-6">
      <SkeletonCard />
    </View>
  );
}
