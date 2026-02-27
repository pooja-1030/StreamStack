import { S3Client, PutObjectCommand, GetObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

const s3Client = new S3Client({
  region: process.env.AWS_REGION ?? "ap-south-1",
});

const UPLOAD_BUCKET = process.env.S3_UPLOAD_BUCKET ?? "streamstack-uploads";
const CONTENT_BUCKET = process.env.S3_CONTENT_BUCKET ?? "streamstack-content";

// Generate a presigned URL for uploading (admin video upload)
export async function getUploadPresignedUrl(key: string, contentType: string) {
  const command = new PutObjectCommand({
    Bucket: UPLOAD_BUCKET,
    Key: key,
    ContentType: contentType,
  });

  return getSignedUrl(s3Client, command, { expiresIn: 3600 }); // 1 hour
}

// Generate a presigned URL for downloading/reading
export async function getDownloadPresignedUrl(key: string, bucket?: string) {
  const command = new GetObjectCommand({
    Bucket: bucket ?? CONTENT_BUCKET,
    Key: key,
  });

  return getSignedUrl(s3Client, command, { expiresIn: 3600 });
}

export { s3Client, UPLOAD_BUCKET, CONTENT_BUCKET };
