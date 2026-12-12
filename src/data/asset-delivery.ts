import delivery from '../../deployment/public-assets.json';

export const publicAssetsBase = delivery.baseUrl.replace(/\/$/, '');

const useOssAssets =
  typeof process !== 'undefined' && process.env?.MAIXON_USE_OSS_ASSETS === '1';

// Always stream V86/owner videos, posters & captions from Hong Kong Aliyun OSS
// (native HTTP 206 byte-range streaming, direct APAC/CN BGP, CORS whitelisted for
// guojindigital.com & maixon.vip), while keeping redesigned brand/hardware/UI assets
// (white DTF604, V9.2.2 dark screenshots, editorial photos) on same-origin Cloudflare.
export function assetUrl(path: string) {
  if (/^\/media\/v86\//.test(path)) {
    return `${publicAssetsBase}${path}`;
  }
  if (!useOssAssets) {
    return path;
  }
  return /^\/(media\/|media-responsive\/|media-web\/|hardware-assets\/|support\/)/.test(path)
    ? `${publicAssetsBase}${path}`
    : path;
}
