import { getSignedUrl } from "@aws-sdk/cloudfront-signer";

const CLOUDFRONT_DOMAIN = process.env.CLOUDFRONT_DOMAIN ?? "";
const KEY_PAIR_ID = process.env.CLOUDFRONT_KEY_PAIR_ID ?? "";
const PRIVATE_KEY = process.env.CLOUDFRONT_PRIVATE_KEY ?? "";

export function getSignedVideoUrl(s3Key: string): string {
  if (!CLOUDFRONT_DOMAIN || !KEY_PAIR_ID || !PRIVATE_KEY) {
    // Development fallback: return a placeholder
    return `https://${CLOUDFRONT_DOMAIN || "d1234example.cloudfront.net"}/${s3Key}`;
  }

  const url = `https://${CLOUDFRONT_DOMAIN}/${s3Key}`;

  // Signed URL expires in 4 hours
  const signedUrl = getSignedUrl({
    url,
    keyPairId: KEY_PAIR_ID,
    privateKey: PRIVATE_KEY,
    dateLessThan: new Date(Date.now() + 4 * 60 * 60 * 1000).toISOString(),
  });

  return signedUrl;
}
