import { clsx } from "clsx";
import { Contact } from "@shared/schema";

interface AvatarProps {
  name: string;
  color?: string;
  className?: string;
  src?: string;
}

export function Avatar({ name, color = "bg-primary", className, src }: AvatarProps) {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <div
      className={clsx(
        "flex items-center justify-center rounded-full text-white font-medium shrink-0 overflow-hidden",
        !src && color,
        className
      )}
    >
      {src ? (
        <img src={src} alt={name} className="w-full h-full object-cover" />
      ) : (
        initials
      )}
    </div>
  );
}
