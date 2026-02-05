const VALID_ASSET_IDS = ['asset1', 'asset2', 'asset3'];
export const DEFAULT_ASSET_ID = VALID_ASSET_IDS[0];

const extractPathname = (url: string): string | null => {
  const match = url.match(/^https?:\/\/[^/]+(\/[^?#]*)/);
  return match ? match[1] : null;
};

export const parseAssetIdFromUrl = (url: string): string | null => {
  const pathname = extractPathname(url);
  if (pathname !== '/clip') {
    return null;
  }

  const idMatch = url.match(/[?&]id=([^&]+)/);
  const id = idMatch ? decodeURIComponent(idMatch[1]) : null;
  return id && VALID_ASSET_IDS.includes(id) ? id : null;
};
