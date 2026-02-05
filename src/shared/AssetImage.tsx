import React from 'react';
import { Image, StyleSheet, StyleProp, ImageStyle } from 'react-native';

type AssetImageProps = {
  assetId: string;
  style?: StyleProp<ImageStyle>;
};

export default function AssetImage({ assetId, style }: AssetImageProps) {
  return (
    <Image
      source={{ uri: assetId }}
      style={[styles.image, style]}
      resizeMode="contain"
      accessible
      accessibilityLabel={`Asset ${assetId}`}
    />
  );
}

const styles = StyleSheet.create({
  image: {
    width: 220,
    height: 220,
  },
});
