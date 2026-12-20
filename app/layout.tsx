import type { Metadata } from "next";
import "./globals.css";
import { IntroVideo } from "@/components/IntroVideo";

export const metadata: Metadata = {
  title: "Personal Website Proposal",
  description: "A personalised website proposal.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>
        <IntroVideo />
        {children}
      </body></html>;
}
