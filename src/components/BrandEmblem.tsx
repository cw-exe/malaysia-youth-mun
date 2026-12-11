import Image from "next/image";

type Props = {
  size?: number;
  priority?: boolean;
  className?: string;
  alt?: string;
};

export function BrandEmblem({
  size = 168,
  priority = false,
  className,
  alt = "Malaysia Youth MUN Conference emblem",
}: Props) {
  return (
    <Image
      src="/logo/emblem.png"
      alt={alt}
      width={size}
      height={size}
      priority={priority}
      className={className}
      sizes={`${size}px`}
    />
  );
}
