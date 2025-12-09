import "../globals.css";
import React from "react";
import Providers from "@/providers/Providers";

type Props = {
  children: React.ReactNode;
};

export const dynamic = "force-static";

export default function RootLayout({ children }: Props) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
