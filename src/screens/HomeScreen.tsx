import React from 'react';
import { StyleSheet, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';
import { DEFAULT_ASSET_ID } from '../utils/helper';
import AssetViewer from '../shared/AssetViewer';

type HomeScreenProps = NativeStackScreenProps<RootStackParamList, 'Home'>;

export default function HomeScreen({ route }: HomeScreenProps) {
  const invocationUrl = route.params?.invocationUrl ?? null;
  const assetId = route.params?.assetId ?? DEFAULT_ASSET_ID;

  return (
    <View style={styles.container}>
      <AssetViewer
        assetId={assetId}
        invocationUrl={invocationUrl}
        title="Nitro Clip Preview"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
});
