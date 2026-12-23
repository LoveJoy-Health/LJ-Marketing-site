import Image from "next/image";

export function OsirisPhone({
  src,
  alt,
  priority = false,
  className = "",
}: {
  src: string;
  alt: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-[2rem] border-[8px] border-[#0b1220] bg-[#0b1220] shadow-[0_28px_60px_rgba(2,8,28,0.45)] ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        width={1206}
        height={2622}
        priority={priority}
        className="h-auto w-full"
      />
    </div>
  );
}
