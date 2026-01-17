"use client";

import logo from "../../../public/logo-black.svg";
import flag from "../../../public/cz-flag.svg";
import Image from "next/image";
import Link from "next/link";
import { Button } from "components/ui/button";
import { Search, ShoppingCart, CircleUserRound } from "lucide-react";
import { APP_NAME } from "lib/constants";
import { useState } from "react";

export default function Header() {
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    "OAK Cameras",
    "OAK Modules",
    "Accessoires",
    "New Product",
    "Guide",
    "Chat",
  ];

  return (
    <header className="w-full">
      <div className="max-w-screen-xl mx-auto  h-20 flex items-center justify-between">
        <button
          className="md:hidden flex-shrink-0"
          onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}
        >
          <span className="block w-6 h-0.5 bg-gray-700 mb-1"></span>
          <span className="block w-6 h-0.5 bg-gray-700 mb-1"></span>
          <span className="block w-6 h-0.5 bg-gray-700"></span>
        </button>

        <Link
          href="/"
          className="flex items-center flex-shrink-0 mx-auto md:mx-0 md:mr-8"
        >
          <Image src={logo} alt="Logo" width={180} height={180} />
        </Link>

        <nav className="hidden md:flex flex-1 items-center gap-6 h-full">
          {navLinks.map((link) => (
            <Link
              key={link}
              href="/"
              className="text-[#667085] font-header hover:text-[#5724e8] font-medium transition flex items-center h-full text-nav-md tracking-nav"
            >
              {link}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4 flex-shrink-0 h-full">
          <Link href="/search">
            <Search className="scale-x-[-1]" />
          </Link>
          <Link href="/shoppin-cart">
            <ShoppingCart />
          </Link>
          <Link href="/user-account">
            <CircleUserRound />
          </Link>
          <Link href="/" className="flex items-center h-full">
            <Image src={flag} alt="Czech Flag" width={30} height={20} />
          </Link>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden px-5 pb-4">
          <nav className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <Link
                key={link}
                href="/"
                className="text-[#667085] font-header hover:text-black transition"
              >
                {link}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
