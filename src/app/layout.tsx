import "./globals.css";
import Navbar from "@/components/nav/Navbar";
import Providers from "./providers";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-[#0F1012] text-white antialiased min-h-screen">
        <Providers>
          <Navbar />
          <main className="pt-20 max-w-[1600px] mx-auto px-6">{children}</main>
        </Providers>
      </body>
    </html>
  );
}
