import React, { useState } from 'react';
import { FlatList, RefreshControl, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Building2 } from 'lucide-react-native';
import { useDebounce } from '../../hooks/useDebounce';
import { usePaginatedList } from '../../hooks/usePaginatedList';
import { getAgencies } from '../../api/agency.api';
import { AgencyCard } from '../../components/agency/AgencyCard';
import { SearchBar } from '../../components/ui/SearchBar';
import { Chip } from '../../components/ui/Chip';
import { EmptyState } from '../../components/ui/EmptyState';
import { Skeleton } from '../../components/ui/Skeleton';
import { colors } from '../../lib/theme';
import type { TabScreenProps } from '../../navigation/types';

export default function AgenciesScreen({ navigation }: TabScreenProps<'Agencies'>) {
  const [search, setSearch] = useState('');
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const debouncedSearch = useDebounce(search, 400);

  const { items, loading, refreshing, refresh, loadMore, loadingMore, error } = usePaginatedList(
    page => getAgencies({ page, limit: 10, search: debouncedSearch || undefined, isVerified: verifiedOnly || undefined }),
    [debouncedSearch, verifiedOnly],
  );

  return (
    <SafeAreaView edges={['top']} className="flex-1 bg-slate-50">
      <View className="px-5 pt-4 pb-3 gap-3">
        <Text className="text-2xl font-extrabold text-slate-900">Agencies</Text>
        <SearchBar value={search} onChangeText={setSearch} onClear={() => setSearch('')} placeholder="Search agencies..." />
        <View className="flex-row">
          <Chip
            label="Verified only"
            selected={verifiedOnly}
            onPress={() => setVerifiedOnly(v => !v)}
          />
        </View>
      </View>

      {loading ? (
        <View className="gap-3 px-5">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-52 rounded-2xl" />
          ))}
        </View>
      ) : (
        <FlatList
          data={items}
          keyExtractor={item => String(item.id)}
          contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 24, gap: 12 }}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={refresh} tintColor={colors.primary[600]} />}
          onEndReachedThreshold={0.4}
          onEndReached={loadMore}
          ListEmptyComponent={
            <EmptyState
              icon={<Building2 size={28} color={colors.slate[300]} />}
              title="No agencies found"
              subtitle={error ?? 'Try a different search term.'}
            />
          }
          ListFooterComponent={loadingMore ? <Skeleton className="h-52 rounded-2xl" /> : undefined}
          renderItem={({ item }) => (
            <AgencyCard agency={item} onPress={() => navigation.navigate('AgencyProfile', { slug: item.slug })} />
          )}
        />
      )}
    </SafeAreaView>
  );
}
