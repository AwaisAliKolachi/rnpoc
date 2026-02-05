import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import AssetImage from './AssetImage';

type AssetViewerProps = {
  assetId: string;
  invocationUrl?: string | null;
  title?: string;
};

export default function AssetViewer({
  assetId,
  invocationUrl,
  title = 'Showing asset',
}: AssetViewerProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.assetId}>{assetId}</Text>
      {invocationUrl ? (
        <>
          <Text style={styles.subtle}>Invocation URL:</Text>
          <Text style={styles.subtle}>{invocationUrl}</Text>
        </>
      ) : null}
      <AssetImage assetId={assetId} style={styles.image} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  title: {
    fontSize: 16,
    marginBottom: 8,
  },
  assetId: {
    fontWeight: '600',
    marginBottom: 12,
  },
  image: {
    marginTop: 16,
  },
  subtle: {
    marginTop: 4,
    fontSize: 12,
    color: '#666666',
  },
});
