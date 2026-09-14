import type { MediaItem, Ratio } from "@/data/projects";

export const ratioClass: Record<Ratio, string> = {
  portrait: "aspect-[4/5]",
  landscape: "aspect-[16/10]",
  square: "aspect-square",
  tall: "aspect-[2/3]",
};

interface MediaFrameProps {
  item: MediaItem;
  alt: string;
  /** Constrain to the item's ratio. When false, images keep their natural height. */
  fixedRatio?: boolean;
  className?: string;
  eager?: boolean;
}

const MediaFrame = ({ item, alt, fixedRatio = true, className = "", eager = false }: MediaFrameProps) => {
  const frame = `relative overflow-hidden bg-surface ${
    fixedRatio ? ratioClass[item.ratio] : ""
  } ${className}`;

  if (item.type === "video") {
    return (
      <div className={frame}>
        <video
          src={item.src}
          poster={item.poster}
          className={fixedRatio ? "h-full w-full object-cover" : "h-auto w-full"}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-label={alt}
        />
      </div>
    );
  }

  return (
    <div className={frame}>
      <img
        src={item.src}
        alt={alt}
        className={fixedRatio ? "h-full w-full object-cover" : "h-auto w-full"}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
      />
    </div>
  );
};

export default MediaFrame;
