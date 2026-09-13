import { MagneticText } from "./MagneticProximity";

interface ThermosLogoProps {
  compact?: boolean;
  inverted?: boolean;
  className?: string;
  showFullImage?: boolean;
}

export function ThermosLogo({
  compact = false,
  inverted = true,
  className = "",
  showFullImage = false,
}: ThermosLogoProps) {
  if (showFullImage) {
    return (
      <a
        href="/"
        className={`thermos-logo ${inverted ? "thermos-logo--inverted" : ""} ${className}`}
        aria-label="SANKET home"
      >
        <img
          src="/sanket-logo-horizontal.png"
          alt="SANKET Logo"
          className="thermos-logo__full"
        />
      </a>
    );
  }

  return (
    <a
      href="/"
      className={`thermos-logo ${inverted ? "thermos-logo--inverted" : ""} ${className}`}
      aria-label="SANKET home"
    >
      <span className="thermos-logo__mark" aria-hidden="true">
        <img
          src="/sanket-logo-mark.png"
          alt="SANKET Emblem"
          width={34}
          height={34}
        />
      </span>
      {!compact && (
        <div className="flex flex-col text-left">
          <span className="thermos-logo__word tracking-[0.22em] font-black text-[15px] leading-none text-white">
            <MagneticText>SANKET</MagneticText>
          </span>
          <span className="text-[7.5px] font-mono tracking-[0.2em] text-zinc-400 uppercase leading-none mt-1 whitespace-nowrap">
            SATELLITE THERMAL INTELLIGENCE SYSTEM
          </span>
        </div>
      )}
    </a>
  );
}

