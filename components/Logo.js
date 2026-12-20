import Image from "next/image";

export default function Logo({ className = "h-10 w-auto" }) {
  return (
    <Image
      src="/logo.png"
      alt="SBFOI LLC logo"
      width={942}
      height={378}
      priority
      className={className}
    />
  );
}
