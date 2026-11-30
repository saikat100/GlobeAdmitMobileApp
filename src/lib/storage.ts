import AsyncStorage from '@react-native-async-storage/async-storage';

// Keys must match across api/client.ts and context/AuthContext.tsx.
export const ACCESS_TOKEN_KEY = 'accessToken';
export const REFRESH_TOKEN_KEY = 'refreshToken';

export const tokenStorage = {
  getAccessToken: () => AsyncStorage.getItem(ACCESS_TOKEN_KEY),
  getRefreshToken: () => AsyncStorage.getItem(REFRESH_TOKEN_KEY),
  setTokens: (accessToken: string, refreshToken: string) =>
    AsyncStorage.setMany({
      [ACCESS_TOKEN_KEY]: accessToken,
      [REFRESH_TOKEN_KEY]: refreshToken,
    }),
  setAccessToken: (accessToken: string) => AsyncStorage.setItem(ACCESS_TOKEN_KEY, accessToken),
  clearTokens: () => AsyncStorage.removeMany([ACCESS_TOKEN_KEY, REFRESH_TOKEN_KEY]),
};
