"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "next/navigation";
import { useState, useTransition, useRef, useEffect } from "react";
import { motion } from "framer-motion";

const GlobeIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-5 w-5"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2h10a2 2 0 002-2v-1a2 2 0 012-2h1.945M7.75 4.05l.01.01M16.25 4.05l.01.01M12 21a9 9 0 110-18 9 9 0 010 18z"
    />
  </svg>
);

export default function LanguageSwitcher() {
  const [isPending, startTransition] = useTransition();
  const router = useRouter();
  const pathname = usePathname();
  const locale = useLocale();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const onSelectLocale = (nextLocale: string) => {
    startTransition(() => {
      const newPath = pathname.startsWith(`/${locale}`)
        ? pathname.replace(`/${locale}`, `/${nextLocale}`)
        : `/${nextLocale}${pathname}`;
      router.replace(newPath);
    });
    setIsOpen(false);
  };

  const dropdownVariants = {
    hidden: { opacity: 0, scale: 0.95, y: -10 },
    visible: { opacity: 1, scale: 1, y: 0 },
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        disabled={isPending}
        className="flex items-center space-x-1 font-semibold"
      >
        <GlobeIcon />
        <span>{locale.toUpperCase()}</span>
      </button>

      {isOpen && (
        <motion.div
          variants={dropdownVariants}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.2, ease: "easeInOut" }}
          className="absolute top-full right-0 mt-2 w-24 bg-white rounded-md shadow-lg z-10"
        >
          <ul className="py-1">
            <li>
              <button
                onClick={() => onSelectLocale("en")}
                className="w-full text-left px-4 py-2 text-sm text-secondary hover:bg-gray-100"
              >
                English
              </button>
            </li>
            <li>
              <button
                onClick={() => onSelectLocale("bg")}
                className="w-full text-left px-4 py-2 text-sm text-secondary hover:bg-gray-100"
              >
                Български
              </button>
            </li>
          </ul>
        </motion.div>
      )}
    </div>
  );
}
