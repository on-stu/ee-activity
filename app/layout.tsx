import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "App Plan Activity",
  description: "Classroom activity for app planning",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased flex flex-col min-h-screen`}
      >
        <nav className="border-b">
          <div className="container mx-auto px-4 py-4 flex items-center justify-between">
            <h1 className="text-xl font-bold">App Plan Activity</h1>
            <div className="flex gap-2">
              <Button variant="ghost" asChild>
                <Link href="/apps">Apps</Link>
              </Button>
              <Button variant="ghost" asChild>
                <Link href="/submit">Submit</Link>
              </Button>
            </div>
          </div>
        </nav>
        <main className="container mx-auto px-4 py-8">{children}</main>
        <footer className="border-t mt-auto">
          <div className="container mx-auto px-4 py-6">
            <div className="text-center text-sm text-muted-foreground space-y-1">
              <p>Created by: Minsu Kim</p>
              <p>Student ID: 202033134</p>
              <p>Lecture: Classroom Interactional Competence</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
