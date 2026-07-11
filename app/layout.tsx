import type { Metadata } from "next";
import Sidebar from "@/components/Sidebar";
import PageTransition from "@/components/PageTransition";
import "./globals.css";

export const metadata: Metadata = {
  title: "Jonghyuk Lim — Portfolio",
  description: "Design portfolio of Jonghyuk Lim.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body className="min-h-screen">
        <div className="mx-auto flex min-h-screen max-w-[1440px] flex-col lg:flex-row">
          <div className="lg:sticky lg:top-0 lg:h-screen lg:shrink-0">
            <Sidebar />
          </div>
          <main className="flex-1 overflow-x-hidden pt-14 lg:pt-0">
            <PageTransition>{children}</PageTransition>
          </main>
        </div>
      </body>
    </html>
  );
}
