import Image from "next/image";

export function InsightsLaptop({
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
    <div className={className}>
      <div className="rounded-t-[1.05rem] border-[9px] border-b-0 border-[#121826] bg-[#121826] shadow-[0_28px_60px_rgba(2,24,72,0.38)]">
        <div className="overflow-hidden rounded-t-[0.4rem] bg-white">
          <Image
            src={src}
            alt={alt}
            width={2880}
            height={1800}
            priority={priority}
            className="h-auto w-full"
          />
        </div>
      </div>
      <div className="relative h-3.5 rounded-b-[0.85rem] bg-[linear-gradient(180deg,#2c3448_0%,#151b28_100%)]">
        <div className="absolute left-1/2 top-0 h-1.5 w-20 -translate-x-1/2 rounded-b-md bg-[#0b1018]" />
      </div>
      <div className="mx-auto h-1.5 w-[22%] rounded-b-full bg-[#0b1018]/75" />
    </div>
  );
}
