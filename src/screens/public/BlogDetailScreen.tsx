import React from 'react';
import { Image, ScrollView, Text, View } from 'react-native';
import { Calendar } from 'lucide-react-native';
import { useApi } from '../../hooks/useApi';
import { getBlogBySlug } from '../../api/blog.api';
import { Screen } from '../../components/ui/Screen';
import { Header } from '../../components/ui/Header';
import { Avatar } from '../../components/ui/Avatar';
import { Skeleton } from '../../components/ui/Skeleton';
import { Button } from '../../components/ui/Button';
import { colors } from '../../lib/theme';
import { formatDate } from '../../lib/utils';
import type { RootStackScreenProps } from '../../navigation/types';

export default function BlogDetailScreen({ navigation, route }: RootStackScreenProps<'BlogDetail'>) {
  const { slug } = route.params;
  const { data: blog, loading, error } = useApi(() => getBlogBySlug(slug), { immediate: true, deps: [slug] });

  return (
    <Screen edges={['left', 'right']}>
      <Header onBack={() => navigation.goBack()} />
      {loading ? (
        <View className="p-5 gap-4">
          <Skeleton className="w-full aspect-video rounded-2xl" />
          <Skeleton className="h-7 w-3/4 rounded-lg" />
          <Skeleton className="h-4 w-1/2 rounded-lg" />
        </View>
      ) : error || !blog ? (
        <View className="flex-1 items-center justify-center px-8">
          <Text className="text-slate-500 text-center mb-4">{error ?? 'Blog post not found.'}</Text>
          <Button variant="outline" onPress={() => navigation.goBack()}>
            Go Back
          </Button>
        </View>
      ) : (
        <ScrollView showsVerticalScrollIndicator={false} contentContainerClassName="pb-10">
          {blog.thumbnail ? (
            <Image source={{ uri: blog.thumbnail }} className="w-full aspect-video" resizeMode="cover" />
          ) : null}
          <View className="px-5 pt-5 gap-4">
            <Text className="text-2xl font-bold text-slate-900 leading-tight">{blog.title}</Text>

            <View className="flex-row flex-wrap items-center gap-5">
              <View className="flex-row items-center gap-2">
                <Avatar uri={blog.author?.avatar} name={blog.author?.name ?? 'GlobeAdmit team'} size="xs" />
                <Text className="text-sm font-medium text-slate-700">{blog.author?.name ?? 'GlobeAdmit team'}</Text>
              </View>
              {blog.publishedAt || blog.createdAt ? (
                <View className="flex-row items-center gap-1.5">
                  <Calendar size={13} color={colors.slate[400]} />
                  <Text className="text-sm text-slate-500">{formatDate(blog.publishedAt ?? blog.createdAt)}</Text>
                </View>
              ) : null}
            </View>

            <View className="h-px bg-slate-100" />

            <Text className="text-[15px] text-slate-700 leading-relaxed">{blog.content}</Text>
          </View>
        </ScrollView>
      )}
    </Screen>
  );
}
