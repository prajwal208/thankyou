import Image from "next/image";
import type { PhotoSlot } from "@/content";
import manifest from "@/lib/photo-manifest.json";

type Manifest = Record<string, { src: string; width: number; height: number; blur: string }>;

export function getPhoto(name: string) {
  const photo = (manifest as Manifest)[name];
  if (!photo) throw new Error(`No photo named "${name}" in /photos. Check src/content.ts.`);
  return photo;
}

/** A photo from /photos. With `fill` it covers its parent; otherwise it keeps its own shape. */
export function Photo({
  slot,
  sizes,
  fill = false,
  preload = false,
  className,
}: {
  slot: PhotoSlot;
  sizes: string;
  fill?: boolean;
  preload?: boolean;
  className?: string;
}) {
  const { src, width, height, blur } = getPhoto(slot.photo);
  return (
    <Image
      src={src}
      alt={slot.alt}
      sizes={sizes}
      preload={preload}
      fetchPriority={preload ? "high" : undefined}
      placeholder="blur"
      blurDataURL={blur}
      draggable={false}
      className={`${fill ? "object-cover" : "h-auto w-full"} ${className ?? ""}`}
      style={{ objectPosition: slot.focus }}
      {...(fill ? { fill: true } : { width, height })}
    />
  );
}
