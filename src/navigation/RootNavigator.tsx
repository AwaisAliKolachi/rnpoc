import React, { useEffect, useRef, useState } from 'react';
import { Linking } from 'react-native';
import {
  NavigationContainer,
  NavigationContainerRef,
} from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/HomeScreen';
import ViewAssetScreen from '../screens/ViewAssetScreen';
import { parseAssetIdFromUrl } from '../utils/helper';
import type { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator() {
  const navigationRef = useRef<NavigationContainerRef<RootStackParamList> | null>(null);
  const [pendingUrl, setPendingUrl] = useState<string | null>(null);

  useEffect(() => {
    const handleUrl = (url: string | null) => {
      if (!url) return;
      const assetId = parseAssetIdFromUrl(url);
      if (assetId) {
        if (navigationRef.current?.isReady()) {
          navigationRef.current.navigate('ViewAsset', { assetId, invocationUrl: url });
        } else {
          setPendingUrl(url);
        }
      } else if (navigationRef.current?.isReady()) {
        navigationRef.current.navigate('Error', {
          message: 'No valid asset ID found in URL.',
        });
      } else {
        setPendingUrl(url);
      }
    };

    Linking.getInitialURL().then(handleUrl).catch(() => {
      if (navigationRef.current?.isReady()) {
        navigationRef.current.navigate('Error', {
          message: 'Failed to read initial URL.',
        });
      }
    });

    const subscription = Linking.addEventListener('url', event => {
      handleUrl(event.url);
    });

    return () => {
      subscription.remove();
    };
  }, []);

  return (
    <NavigationContainer
      ref={navigationRef}
      onReady={() => {
        if (!pendingUrl) return;
        const assetId = parseAssetIdFromUrl(pendingUrl);
        if (assetId) {
          navigationRef.current?.navigate('ViewAsset', {
            assetId,
            invocationUrl: pendingUrl,
          });
        } else {
          navigationRef.current?.navigate('Error', {
            message: 'No valid asset ID found in URL.',
          });
        }
        setPendingUrl(null);
      }}
    >
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="ViewAsset" component={ViewAssetScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
