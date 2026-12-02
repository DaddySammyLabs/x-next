import React from "react";
import Image from "next/image";
import Link from "next/link";

const Header = () => {
  return (
    <header className="border-b border-white/10 px-6 py-4 flex items-center justify-between bg-black">
      <Link href={"/"} className="flex items-center gap-3">
        <Image
          src="/icons/x-twitter.svg"
          alt="X logo"
          width={28}
          height={28}
          priority
        />
      </Link>

      <nav className="flex gap-6 text-sm text-white/80 ">
        <Link href="/" className="hover:text-white transition-colors">
          Home
        </Link>
        <Link href="/" className="hover:text-white transition-colors">
          Explore
        </Link>
        <Link
          href="/profile/username"
          className="hover:text-white transition-colors"
        >
          Profile
        </Link>
      </nav>
    </header>
  );
};

export default Header;
