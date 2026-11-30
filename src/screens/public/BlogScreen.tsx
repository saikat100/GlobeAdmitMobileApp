import React from 'react';
import { FlatList, Image, Pressable, RefreshControl, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BookOpen, Calendar, User } from 'lucide-react-native';
import { usePaginatedList } from '../../hooks/usePaginatedList';
import { getBlogs } from '../../api/blog.api';
import { EmptyState } from '../../components/ui/EmptyState';
import { Skeleton } from '../../components/ui/Skeleton';
import { colors } from '../../lib/theme';
import { formatDate } from '../../lib/utils';
import type { Blog } from '../../types';
import type { TabScreenProps } from '../../navigation/types';

function BlogCard({ post, onPress }: { post: Blog; onPress: () => void }) {
  const date = post.publishedAt ?? post.createdAt;
  return (
    <Pressable onPress={onPress} className="bg-white rounded-2xl border border-slate-100 overflow-hidden active:opacity-90">
      {post.thumbnail ? (
        <Image source={{ uri: post.thumbnail }} className="w-full aspect-video" resizeMode="cover" />
      ) : (
        <View className="w-full aspect-video bg-slate-100 items-center justify-center">
          <BookOpen size={32} color={colors.slate[300]} />
        </View>
      )}
      <View className="p-4 gap-2">
        <Text numberOfLines={2} className="text-[15px] font-bold text-slate-900 leading-snug">
          {post.title}
        </Text>
        {post.excerpt ? (
          <Text numberOfLines={2} className="text-[13px] text-slate-500 leading-relaxed">
            {post.excerpt}
          </Text>
        ) : null}
        <View className="flex-row items-center justify-between pt-2 mt-1 border-t border-slate-100">
          <View className="flex-row items-center gap-1.5">
            <User size={12} color={colors.slate[400]} />
            <Text className="text-xs text-slate-400">{post.author?.name ?? 'GlobeAdmit team'}</Text>
          </View>
          {date ? (
            <View className="flex-row items-center gap-1.5">
              <Calendar size={12} color={colors.slate[400]} />
              <Text className="text-xs text-slate-400">{formatDate(date)}</Text>
            </View>
          ) : null}
        </View>
      </View>
    </Pressable>
  );
}

export default function BlogScreen({ navigation }: TabScreenProps<'Blog'>) {
  const { items, loading, refreshing, refresh, loadMore, loadingMore, error } = usePaginatedList(
    page => getBlogs({ page, limit: 10 }),
    [],
  );

  return (
    <SafeAreaView edges={['top']} className="flex-1 bg-slate-50">
      <View className="px-5 pt-4 pb-3">
        <Text className="text-2xl font-extrabold text-slate-900">Blog</Text>
        <Text className="text-sm text-slate-500 mt-1">Articles, guides and updates from the GlobeAdmit team.</Text>
      </View>

      {loading ? (
        <View className="gap-3 px-5">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-64 rounded-2xl" />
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
              icon={<BookOpen size={28} color={colors.slate[300]} />}
              title="No blog posts yet"
              subtitle={error ?? 'Check back soon for guides and updates from the GlobeAdmit team.'}
            />
          }
          ListFooterComponent={loadingMore ? <Skeleton className="h-64 rounded-2xl" /> : undefined}
          renderItem={({ item }) => <BlogCard post={item} onPress={() => navigation.navigate('BlogDetail', { slug: item.slug })} />}
        />
      )}
    </SafeAreaView>
  );
}
