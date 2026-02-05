import React from 'react';
import { StyleSheet, TouchableOpacity, View, Text } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';
import AssetViewer from '../shared/AssetViewer';

type ViewAssetScreenProps = NativeStackScreenProps<RootStackParamList, 'ViewAsset'>;

export default function ViewAssetScreen({ navigation, route }: ViewAssetScreenProps) {
  const { assetId, invocationUrl } = route.params;

  return (
    <View style={styles.container}>
      <AssetViewer
        assetId={assetId}
        invocationUrl={invocationUrl}
        title="Viewing asset"
      />
      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Home')}>
        <Text style={styles.buttonText}>Back</Text>
      </TouchableOpacity>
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
  button: {
    marginTop: 20,
    backgroundColor: '#111111',
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 8,
  },
  buttonText: {
    color: '#ffffff',
    fontWeight: '600',
  },
});
