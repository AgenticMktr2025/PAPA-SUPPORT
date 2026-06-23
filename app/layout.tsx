import type { Metadata } from "next";
import "./globals.css";
import { Nav } from "../components/Nav";

export const metadata: Metadata = {
  title: "Fathercraft Family OS",
  description: "A Fair Play-inspired operating system for modern family life.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <div className="flex min-h-screen">
          <Nav />
          {/* Content offset for desktop sidebar */}
          <main className="flex-1 md:ml-56 pb-20 md:pb-0">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
