export type RootStackParamList = {
  Home: { assetId?: string; invocationUrl?: string } | undefined;
  ViewAsset: { assetId: string; invocationUrl?: string };
  Error: { message: string };
};
