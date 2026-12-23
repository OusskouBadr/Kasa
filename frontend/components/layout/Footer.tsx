import Image from "next/image";

export default function Footer() {
  return (
    <footer className="flex min-h-16 w-full items-center justify-between bg-white px-10">

      <Image
        src="/images/logo-kasa.svg"
        alt="Kasa"
        width={47}
        height={54}
      />

      <p className="text-xs text-grey-dark">
        &copy; 2026 Kasa. All rights reserved
      </p>

    </footer>
  );
}