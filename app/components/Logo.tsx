import Image from "next/image";
import Link from "next/link";
import { LOGO_PATH } from "@/data/company-contact";

type LogoProps = {
  href?: string;
  className?: string;
  priority?: boolean;
  linked?: boolean;
  onClick?: () => void;
};

export default function Logo({
  href = "/",
  className = "h-10 sm:h-12 w-auto",
  priority = false,
  linked = true,
  onClick,
}: LogoProps) {
  const img = (
    <Image
      src={LOGO_PATH}
      alt="SIGN TRAFFIC"
      width={220}
      height={70}
      priority={priority}
      className={`object-contain ${className}`}
    />
  );

  if (linked) {
    return (
      <Link href={href} onClick={onClick} aria-label="Go to SIGN TRAFFIC homepage" className="shrink-0 inline-flex">
        {img}
      </Link>
    );
  }

  return <span className="shrink-0 inline-flex">{img}</span>;
}
