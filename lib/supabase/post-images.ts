const MAX_POST_IMAGE_SIZE = 5 * 1024 * 1024;
const IMAGE_EXTENSIONS: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
};

export function getPostImageExtension(file: File): string {
  const extension = IMAGE_EXTENSIONS[file.type];

  if (!extension) {
    throw new Error("Choose a JPEG, PNG, WebP, or GIF image.");
  }

  if (file.size > MAX_POST_IMAGE_SIZE) {
    throw new Error("Images must be 5 MB or smaller.");
  }

  return extension;
}
