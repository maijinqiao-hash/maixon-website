import delivery from '../../deployment/public-assets.json';

export const publicAssetsBase = delivery.baseUrl.replace(/\/$/, '');

const useOssAssets =
  typeof process !== 'undefined' && process.env?.MAIXON_USE_OSS_ASSETS === '1';

export function assetUrl(path: string) {
  if (!useOssAssets) {
    return path;
  }
  return /^\/(media\/|media-responsive\/|media-web\/|hardware-assets\/|support\/)/.test(path)
    ? `${publicAssetsBase}${path}`
    : path;
}
