"use client";

import { usePathname, useRouter } from "next/navigation";
import React from "react";

export default function LanguageSwitcher() {
  const pathname = usePathname();
  const router = useRouter();

  const currentLocale = pathname?.split("/")[1] || "en";

  const toggleLocale = () => {
    const newLocale = currentLocale === "en" ? "fr" : "en";
    const newPath = pathname.replace(`/${currentLocale}`, `/${newLocale}`);
    router.push(newPath);
  };

  return (
    <button
      onClick={toggleLocale}
      className="px-3 py-1 border border-gray-300 rounded-md hover:bg-gray-100"
    >
      {currentLocale === "en" ? "Français" : "English"}
    </button>
  );
}
