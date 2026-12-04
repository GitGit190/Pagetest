import { useState } from "react";
import "./Avatar.css";

export function Avatar({ name, image }: { name: string; image?: string }) {
  const [failedImage, setFailedImage] = useState<string>();
  const initials = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase())
    .join("");
  const hue = name.length % 4;

  return (
    <span className="avatar" data-hue={hue} aria-hidden="true">
      {image && failedImage !== image ? (
        <img
          src={image}
          alt=""
          loading="lazy"
          onError={() => setFailedImage(image)}
        />
      ) : (
        initials
      )}
    </span>
  );
}
