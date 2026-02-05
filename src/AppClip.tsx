import React, { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import AssetViewer from './shared/AssetViewer';

const VALID_ASSET_IDS = ['asset1', 'asset2', 'asset3'];

type AppClipProps = { initialURL?: string };

const extractPathname = (url: string): string | null => {
  const match = url.match(/^https?:\/\/[^/]+(\/[^?#]*)/);
  return match ? match[1] : null;
};

const parseAssetIdFromUrl = (url: string): string | null => {
  const pathname = extractPathname(url);
  if (pathname !== '/clip') {
    return null;
  }

  const idMatch = url.match(/[?&]id=([^&]+)/);
  const id = idMatch ? decodeURIComponent(idMatch[1]) : null;
  return id && VALID_ASSET_IDS.includes(id) ? id : null;
};

export default function AppClip({ initialURL }: AppClipProps) {
  const assetId = useMemo(() => {
    if (!initialURL) return null;
    return parseAssetIdFromUrl(initialURL);
  }, [initialURL]);

  if (!initialURL) {
    return (
      <View style={styles.centered}>
        <Text>No URL received.</Text>
      </View>
    );
  }

  if (!assetId) {
    return (
      <View style={styles.centered}>
        <Text>Invalid or missing asset ID.</Text>
        <Text style={styles.subtle}>Invocation URL:</Text>
        <Text style={styles.subtle}>{initialURL}</Text>
      </View>
    );
  }

  return (
    <View style={styles.centered}>
      <AssetViewer
        assetId={assetId}
        invocationUrl={initialURL}
        title="Nitro Clip"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  subtle: {
    marginTop: 8,
    fontSize: 12,
    color: '#666666',
  },
});
