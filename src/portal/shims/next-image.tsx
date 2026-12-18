/** Browser stand-in for `next/image`: a plain <img>. */
import type { ImgHTMLAttributes } from "react";

type ImageProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src"> & {
  src: string | { src: string };
  priority?: boolean;
  fill?: boolean;
  quality?: number;
  placeholder?: string;
  unoptimized?: boolean;
};

export default function Image({ src, priority, fill, quality: _q, placeholder: _p, unoptimized: _u, style, ...rest }: ImageProps) {
  return (
    <img
      src={typeof src === "string" ? src : src.src}
      loading={priority ? "eager" : (rest.loading ?? "lazy")}
      decoding="async"
      style={fill ? { position: "absolute", inset: 0, width: "100%", height: "100%", ...style } : style}
      {...rest}
    />
  );
}
