"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
export default function Navbar() {
  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300
        ${
          isScrolled
            ? "bg-white/80 backdrop-blur shadow-md text-gray-800 py-3"
            : "bg-transparent text-white py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-16 flex items-center justify-between">
          {/* LOGO */}
          <Link href="/" className="font-bold text-xl flex gap-4  image">
           <Image src="/logo/logo.png" width={30} height={30} alt="logo"/> ALMEX BINTANG TIMUR
          </Link>
          {/* DESKTOP MENU */}
          <div className="hidden md:flex items-center gap-8 text-sm">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.path}
                className="relative group"
              >
                {link.name}
                <span
                  className={`absolute left-0 -bottom-1 h-0.5 w-0 group-hover:w-full transition-all duration-300
                  ${isScrolled ? "bg-gray-800" : "bg-white"}`}
                />
              </a>
            ))}
            
          </div>

          {/* MOBILE BUTTON */}
          <button
            onClick={() => setIsMenuOpen(true)}
            className="md:hidden text-2xl"
          >
            ☰
          </button>
        </div>
      </nav>

      {/* MOBILE MENU */}
      <div
        className={`fixed inset-0 z-[999] bg-[#262626] flex flex-col items-center justify-center gap-6 text-lg transition-transform duration-300
        ${isMenuOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <button
          className="absolute top-6 right-6 text-2xl"
          onClick={() => setIsMenuOpen(false)}
        >
          ✕
        </button>

        {navLinks.map((link) => (
          <a
            key={link.name}
            href={link.path}
            onClick={() => setIsMenuOpen(false)}
          >
            {link.name}
          </a>
        ))}

        
      </div>

      {/* SPACER */}
      <div className="h-22" />
    </>
  );
}