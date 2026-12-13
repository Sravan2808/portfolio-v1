import images from "@/config/cloudinary-images.json";

export function imageUrl(path: keyof typeof images) {
  return `https://res.cloudinary.com/ueubhtqx/image/upload/${images[path]}`;
}

export function blogImage(slug: string, file = "0.png") {
  const path = `/blog/${slug}/${file}`;
  return Object.hasOwn(images, path) ? imageUrl(path as keyof typeof images) : path;
}
