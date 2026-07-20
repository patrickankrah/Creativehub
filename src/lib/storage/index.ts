import { v2 as cloudinary, UploadApiResponse } from 'cloudinary';
import { S3Client, PutObjectCommand, DeleteObjectCommand, GetObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';

// Cloudinary config
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// S3 config
const s3Client = new S3Client({
  region: process.env.AWS_REGION || 'us-east-1',
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID!,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!,
  },
});

const S3_BUCKET = process.env.AWS_S3_BUCKET!;

// ─── Cloudinary (images, thumbnails, profile pics) ───

export async function uploadToCloudinary(
  file: string | Buffer,
  options: { folder?: string; resourceType?: 'image' | 'video' | 'raw'; transformation?: Record<string, unknown>[] } = {}
): Promise<UploadApiResponse> {
  const { folder = 'creativehub', resourceType = 'image', transformation } = options;

  return new Promise((resolve, reject) => {
    const uploadOptions: Record<string, unknown> = {
      folder,
      resource_type: resourceType,
      quality: 'auto',
      fetch_format: 'auto',
    };

    if (transformation) uploadOptions.transformation = transformation;

    if (typeof file === 'string') {
      cloudinary.uploader.upload(file, uploadOptions, (error, result) => {
        if (error) reject(error);
        else resolve(result!);
      });
    } else {
      cloudinary.uploader.upload_stream(uploadOptions, (error, result) => {
        if (error) reject(error);
        else resolve(result!);
      }).end(file);
    }
  });
}

export async function deleteFromCloudinary(publicId: string, resourceType: string = 'image') {
  return cloudinary.uploader.destroy(publicId, { resource_type: resourceType });
}

export function getCloudinaryUrl(publicId: string, transforms: Record<string, unknown> = {}) {
  return cloudinary.url(publicId, {
    secure: true,
    quality: 'auto',
    fetch_format: 'auto',
    ...transforms,
  });
}

export function getThumbnailUrl(publicId: string, width: number = 400, height: number = 400) {
  return getCloudinaryUrl(publicId, { width, height, crop: 'fill', gravity: 'auto' });
}

// ─── S3 (large files, digital products, downloads) ───

export async function uploadToS3(file: Buffer, key: string, contentType: string) {
  await s3Client.send(
    new PutObjectCommand({
      Bucket: S3_BUCKET,
      Key: key,
      Body: file,
      ContentType: contentType,
    })
  );
  return { key, url: `https://${S3_BUCKET}.s3.amazonaws.com/${key}` };
}

export async function deleteFromS3(key: string) {
  await s3Client.send(new DeleteObjectCommand({ Bucket: S3_BUCKET, Key: key }));
}

export async function getSignedDownloadUrl(key: string, expiresIn: number = 3600) {
  const command = new GetObjectCommand({ Bucket: S3_BUCKET, Key: key });
  return getSignedUrl(s3Client, command, { expiresIn });
}

// ─── Unified upload ───

export type UploadTarget = 'cloudinary' | 's3';

export async function uploadFile(
  file: Buffer,
  filename: string,
  contentType: string,
  target: UploadTarget = 'cloudinary'
) {
  if (target === 's3') {
    const key = `uploads/${Date.now()}-${filename}`;
    return uploadToS3(file, key, contentType);
  }

  const resourceType = contentType.startsWith('video') ? 'video' : contentType.startsWith('image') ? 'image' : 'raw';
  const result = await uploadToCloudinary(file, { resourceType });
  return { key: result.public_id, url: result.secure_url };
}
