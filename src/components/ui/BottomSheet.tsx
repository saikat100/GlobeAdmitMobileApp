import React from 'react';
import { Modal, Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { X } from 'lucide-react-native';
import { colors } from '../../lib/theme';

interface BottomSheetProps {
  visible: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}

export function BottomSheet({ visible, onClose, title, children, footer }: BottomSheetProps) {
  const insets = useSafeAreaInsets();

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <Pressable className="flex-1 bg-black/40" onPress={onClose} />
      <View
        className="absolute bottom-0 left-0 right-0 bg-white rounded-t-3xl max-h-[85%]"
        style={{
          shadowColor: '#000',
          shadowOpacity: 0.15,
          shadowRadius: 20,
          shadowOffset: { width: 0, height: -4 },
        }}>
        <View className="items-center pt-3 pb-1">
          <View className="w-10 h-1.5 rounded-full bg-slate-200" />
        </View>
        {title ? (
          <View className="flex-row items-center justify-between px-5 pt-2 pb-4 border-b border-slate-100">
            <Text className="text-base font-bold text-slate-900">{title}</Text>
            <Pressable
              onPress={onClose}
              hitSlop={8}
              className="w-8 h-8 rounded-full bg-slate-100 items-center justify-center">
              <X size={16} color={colors.slate[600]} />
            </Pressable>
          </View>
        ) : null}
        <View className="px-5 py-4">{children}</View>
        {footer ? <View className="px-5 pt-2 border-t border-slate-100">{footer}</View> : null}
        <View style={{ height: Math.max(insets.bottom, 16) }} />
      </View>
    </Modal>
  );
}
