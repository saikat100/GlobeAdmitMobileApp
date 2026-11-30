import React from 'react';
import { Text, View } from 'react-native';
import { Star } from 'lucide-react-native';
import { colors } from '../../lib/theme';

interface RatingStarsProps {
  rating: number;
  size?: number;
  showValue?: boolean;
  reviews?: number;
  textClassName?: string;
}

export function RatingStars({ rating, size = 14, showValue = false, reviews, textClassName }: RatingStarsProps) {
  return (
    <View className="flex-row items-center gap-1.5">
      <View className="flex-row items-center gap-0.5">
        {[1, 2, 3, 4, 5].map(i => (
          <Star
            key={i}
            size={size}
            color={i <= Math.round(rating) ? colors.amber[500] : colors.slate[200]}
            fill={i <= Math.round(rating) ? colors.amber[500] : colors.slate[200]}
          />
        ))}
      </View>
      {showValue ? (
        <Text className={textClassName ?? 'text-xs font-bold text-slate-700'}>{rating.toFixed(1)}</Text>
      ) : null}
      {reviews !== undefined ? (
        <Text className="text-xs text-slate-400">
          ({reviews} {reviews === 1 ? 'review' : 'reviews'})
        </Text>
      ) : null}
    </View>
  );
}
