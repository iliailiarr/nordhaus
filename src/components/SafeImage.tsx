import { useState } from "react";
import { ImageOff } from "lucide-react";

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fit?: "cover" | "contain";
  loading?: "lazy" | "eager";
}

/**
 * Изображение, которое при ошибке загрузки показывает нейтральный фон
 * вместо битой картинки.
 */
export default function SafeImage({
  src,
  alt,
  className = "",
  fit = "cover",
  loading = "lazy",
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);
  const fitClass = fit === "cover" ? "object-cover" : "object-contain";

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center bg-stone text-ink-muted ${className}`}
      >
        <ImageOff className="h-10 w-10" aria-hidden="true" />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      onError={() => setFailed(true)}
      className={`${fitClass} ${className}`}
    />
  );
}
