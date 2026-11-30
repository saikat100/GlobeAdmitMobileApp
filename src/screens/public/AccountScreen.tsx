import React from 'react';
import { Alert, Image, Pressable, ScrollView, Text, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Bell, ChevronRight, FileText, LayoutDashboard, LogOut, MessageCircle, ShieldCheck, User as UserIcon } from 'lucide-react-native';
import { useAuth } from '../../context/AuthContext';
import { Screen } from '../../components/ui/Screen';
import { Avatar } from '../../components/ui/Avatar';
import { Button } from '../../components/ui/Button';
import { colors, gradients } from '../../lib/theme';
import type { TabScreenProps } from '../../navigation/types';

const DASHBOARD_LABEL: Record<string, string> = {
  ADMIN: 'Admin panel',
  AGENCY: 'Agency dashboard',
  USER: 'My dashboard',
};

const ROLE_LABEL: Record<string, string> = {
  ADMIN: 'Admin',
  AGENCY: 'Agency',
  USER: 'Student or guardian',
};

function MenuRow({ icon, label, onPress }: { icon: React.ReactNode; label: string; onPress: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      className="flex-row items-center justify-between px-4 h-14 bg-white rounded-2xl border border-slate-100 active:bg-slate-50">
      <View className="flex-row items-center gap-3">
        {icon}
        <Text className="text-[15px] font-semibold text-slate-800">{label}</Text>
      </View>
      <ChevronRight size={16} color={colors.slate[300]} />
    </Pressable>
  );
}

export default function AccountScreen({ navigation }: TabScreenProps<'Account'>) {
  const { user, isAuthenticated, logout } = useAuth();

  const comingSoon = (feature: string) => Alert.alert('Not in the app yet', `${feature} is not available in the app yet. Please use the GlobeAdmit website for now.`);

  if (!isAuthenticated || !user) {
    return (
      <Screen>
        <View className="flex-1 items-center justify-center px-8">
          <Image
            source={require('../../assets/logo.png')}
            className="w-44 h-11 mb-8"
            resizeMode="contain"
          />
          <View className="mb-6">
            <LinearGradient colors={gradients.primary} className="w-20 h-20 rounded-3xl items-center justify-center">
              <UserIcon size={32} color="#fff" />
            </LinearGradient>
          </View>
          <Text className="text-xl font-bold text-slate-900 mb-2 text-center">Sign in to your account</Text>
          <Text className="text-sm text-slate-500 text-center leading-relaxed mb-8">
            Sign in, or create an account to book verified agencies for your study-abroad plans.
          </Text>
          <Button size="lg" fullWidth onPress={() => navigation.navigate('Login')}>
            Sign in
          </Button>
          <Button variant="outline" size="lg" fullWidth className="mt-3" onPress={() => navigation.navigate('Register')}>
            Create account
          </Button>
        </View>
      </Screen>
    );
  }

  return (
    <Screen>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerClassName="px-5 pt-4 pb-10 gap-6">
        <LinearGradient colors={gradients.brand} className="rounded-3xl p-5 flex-row items-center gap-4">
          <Avatar uri={user.avatar} name={user.name} size="lg" ringed />
          <View className="flex-1 min-w-0">
            <Text numberOfLines={1} className="text-white text-lg font-bold">
              {user.name}
            </Text>
            <Text numberOfLines={1} className="text-indigo-100 text-xs mt-0.5">
              {user.email}
            </Text>
            <View className="self-start bg-white/15 rounded-full px-2.5 py-0.5 mt-2">
              <Text className="text-white text-[10px] font-bold uppercase tracking-wide">{ROLE_LABEL[user.role] ?? user.role}</Text>
            </View>
          </View>
        </LinearGradient>

        <View className="gap-3">
          <MenuRow
            icon={<LayoutDashboard size={18} color={colors.primary[600]} />}
            label={DASHBOARD_LABEL[user.role] ?? 'Dashboard'}
            onPress={() => comingSoon('Your dashboard')}
          />
          <MenuRow
            icon={<FileText size={18} color={colors.primary[600]} />}
            label="My bookings"
            onPress={() => comingSoon('Bookings')}
          />
          <MenuRow
            icon={<MessageCircle size={18} color={colors.primary[600]} />}
            label="Messages"
            onPress={() => comingSoon('Messages')}
          />
          <MenuRow
            icon={<Bell size={18} color={colors.primary[600]} />}
            label="Notifications"
            onPress={() => comingSoon('Notifications')}
          />
          <MenuRow
            icon={<UserIcon size={18} color={colors.primary[600]} />}
            label="Edit profile"
            onPress={() => comingSoon('Profile editing')}
          />
          {user.role === 'ADMIN' ? (
            <MenuRow
              icon={<ShieldCheck size={18} color={colors.primary[600]} />}
              label="Platform settings"
              onPress={() => comingSoon('Platform settings')}
            />
          ) : null}
        </View>

        <Button
          variant="outline"
          size="lg"
          fullWidth
          leftIcon={<LogOut size={16} color={colors.red[600]} />}
          textClassName="text-red-600"
          className="border-red-200"
          onPress={logout}>
          Sign out
        </Button>
      </ScrollView>
    </Screen>
  );
}
