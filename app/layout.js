import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SessionWrapper from "@/components/sessionWrapper.js"


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Get me A chai - Found Your Project With Chai",
  description: "This Website is a crowdFunding plateform For creators lovers",
  icons:{
    icon:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ6SqP2KCMMEs9lNQCfOlN9zYrOvusBVXueLyVRbtcAkg&s=10"
  }
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <SessionWrapper>
        <Navbar/>
        
        <div className="relative min-h-[85.5vh] bg-slate-950">
  {/* Grid Background */}
  <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:14px_24px]"></div>

  {/* Page Content */}
  <div className="relative z-10 flex-1">
    {children}
  </div>
</div>
      
    
        <Footer/>
        </SessionWrapper>
       
        </body>
    </html>
  );
}
