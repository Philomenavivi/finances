import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "./components/header";
import UpperHeader from "./components/upper-header";
import Bottom from "./footer/bottom";
import PROGRAMES from "./programmes/page";
import _contact from "./_contact/page";
import News from "./_component/news";
import Who from "./_component/who-we-are";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "My Super Duper App",
  description: "This is my super duper app built with Next.js and Tailwind CSS.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <div className="bg-blue-800 py-2 px-4 ">

          <div className=" bg-blue-800 py-2 px-4  gap-0">


            <UpperHeader />
          </div>
          <div className="max-w-2xl mx-auto">
            <Header />
          </div>
        </div>

        <div className="max-w-2xl mx-auto">
          {children}
        </div>
        <div className="max-w-2xl mx-auto">
          <_contact />

        </div>
        <div className="max-w-2xl mx-auto">
          <News />
        </div>
        <div className="max-w-2xl mx-auto">
          <PROGRAMES />
        </div>
        <div>
          <Who />
        </div>



        <div className="max-w-2xl mx-auto">
          <Bottom />
        </div>
      </body>
    </html>
  );
}
