"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Wifi } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Efek untuk mendeteksi scroll agar navbar berubah warna
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Beranda", href: "/" },
    { name: "Paket Internet", href: "#paket" },
    { name: "Coverage Area", href: "#coverage" },
    { name: "Tentang Kami", href: "#about" },
  ];

  return (
    <header
      className={cn(
        "fixed top-0 w-full z-50 transition-all duration-300",
        scrolled 
          ? "bg-primary/95 backdrop-blur-md shadow-md py-3" 
          : "bg-transparent py-5"
      )}
    >
      <div className="container flex items-center justify-between">
        {/* LOGO */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="bg-electric p-2 rounded-lg text-white">
            <Wifi size={24} />
          </div>
          <span className="text-2xl font-bold text-white tracking-tight">
            ALESHA <span className="text-electric">NET</span>
          </span>
        </Link>

        {/* DESKTOP MENU */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-gray-200 hover:text-white hover:underline decoration-electric underline-offset-4 transition-all"
            >
              {link.name}
            </Link>
          ))}
          <button className="px-5 py-2.5 bg-electric hover:bg-electric/90 text-white rounded-full font-semibold transition-all text-sm">
            Login Member
          </button>
        </nav>

        {/* MOBILE TOGGLE */}
        <button 
          className="md:hidden text-white" 
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* MOBILE MENU DROPDOWN */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-primary border-t border-white/10 p-4 flex flex-col gap-4 shadow-xl">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-white py-2 border-b border-white/5 hover:text-electric"
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <button className="w-full py-3 bg-electric text-white rounded-lg font-bold">
            Login Member
          </button>
        </div>
      )}
    </header>
  );
}