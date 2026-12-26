export default function photoLoader({ src, width }: { src: string; width: number }) {
  return `/photos/${src}-${width}.webp`;
}
