import type { Metadata } from "next";
import localFont from "next/font/local";
import Sidebar from "@/components/Sidebar";
import PageTransition from "@/components/PageTransition";
import "./globals.css";

// Pretendard: 한글과 영문 메트릭이 일관된 가변 폰트. 저장소에 self-host하여
// 외부 CDN 없이 항상 동일하게 적용됩니다.
const pretendard = localFont({
  src: "./fonts/PretendardVariable.woff2",
  variable: "--font-pretendard",
  display: "swap",
  weight: "45 920",
});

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
    <html lang="ko" className={pretendard.variable} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("theme");var d=t?t==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;if(d)document.documentElement.classList.add("dark");}catch(e){}})();`,
          }}
        />
      </head>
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
