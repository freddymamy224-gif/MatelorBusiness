import Image from "next/image";

export default function ProductImage({ src, alt }) {
  return (
    <div className="product-image">
      <Image
        alt={alt}
        className="product-image-content"
        fill
        sizes="(max-width: 640px) 82vw, (max-width: 1024px) 42vw, 23vw"
        src={src}
      />
    </div>
  );
}
