import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";

interface OptimizedImageProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean; // Load immediately without lazy loading
  aspectRatio?: string;
  objectFit?: "cover" | "contain" | "fill";
  onLoad?: () => void;
}

/**
 * OptimizedImage component with:
 * - Lazy loading via Intersection Observer
 * - Smooth fade-in animation on load
 * - Loading placeholder with blur effect
 * - Priority loading option for above-the-fold images
 */
const OptimizedImage = ({
  src,
  alt,
  className = "",
  priority = false,
  aspectRatio,
  objectFit = "cover",
  onLoad,
}: OptimizedImageProps) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isInView, setIsInView] = useState(priority);
  const imgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (priority) {
      setIsInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      {
        rootMargin: "200px", // Start loading 200px before entering viewport
        threshold: 0,
      }
    );

    if (imgRef.current) {
      observer.observe(imgRef.current);
    }

    return () => observer.disconnect();
  }, [priority]);

  const handleLoad = () => {
    setIsLoaded(true);
    onLoad?.();
  };

  return (
    <div
      ref={imgRef}
      className={`relative overflow-hidden ${className}`}
      style={{ aspectRatio }}
    >
      {/* Loading placeholder */}
      <div
        className={`absolute inset-0 bg-gradient-to-br from-slate-200 to-slate-300 transition-opacity duration-500 ${
          isLoaded ? "opacity-0" : "opacity-100"
        }`}
      >
        {/* Shimmer effect */}
        <div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/30 to-transparent" />
      </div>

      {/* Actual image */}
      {isInView && (
        <motion.img
          src={src}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          onLoad={handleLoad}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={isLoaded ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className={`absolute inset-0 w-full h-full object-${objectFit}`}
        />
      )}
    </div>
  );
};

export default OptimizedImage;

/**
 * BannerImage - Specifically optimized for hero/banner images
 * Uses priority loading and handles overlay content
 */
interface BannerImageProps {
  src: string;
  alt: string;
  className?: string;
  overlayClassName?: string;
  children?: React.ReactNode;
  aspectRatio?: string;
}

export const BannerImage = ({
  src,
  alt,
  className = "",
  overlayClassName = "bg-gradient-to-b from-black/40 via-black/50 to-black/40",
  children,
  aspectRatio = "21/9",
}: BannerImageProps) => {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <section 
      className={`relative w-full overflow-hidden ${className}`}
      style={{ minHeight: '50vh' }}
    >
      {/* Aspect ratio container for tablet and desktop */}
      <div className="hidden md:block absolute inset-0" style={{ aspectRatio }} />
      
      {/* Loading placeholder */}
      <div
        className={`absolute inset-0 bg-gradient-to-br from-slate-700 to-slate-800 transition-opacity duration-700 ${
          isLoaded ? "opacity-0" : "opacity-100"
        }`}
      >
        <div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      </div>

      {/* Banner image with priority loading */}
      <motion.img
        src={src}
        alt={alt}
        loading="eager"
        decoding="async"
        fetchPriority="high"
        onLoad={() => setIsLoaded(true)}
        initial={{ scale: 1.1, opacity: 0 }}
        animate={isLoaded ? { scale: 1, opacity: 1 } : { scale: 1.1, opacity: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Overlay */}
      <div className={`absolute inset-0 ${overlayClassName}`} />

      {/* Content */}
      {children && (
        <div className="absolute inset-0 flex items-center justify-center px-4 sm:px-6">
          {children}
        </div>
      )}
    </section>
  );
};
