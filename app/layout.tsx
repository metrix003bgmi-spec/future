import './globals.css';
import { Inter, Atkinson_Hyperlegible } from 'next/font/google';
import ClarityProvider from '@/components/ClarityProvider';
import { SelectionProvider } from "@/components/SelectionContext";


const primaryFont = Inter({
  subsets: ['latin'],
  variable: '--font-primary', 
});

// Configure Atkinson_Hyperlegible with separate weight and style
const headingFont = Atkinson_Hyperlegible({
  subsets: ['latin'],
  weight: '400', 
  style: ['normal', 'italic'], 
  variable: '--font-heading',
});

export const metadata = {
  title: 'FurnWalk | Official Website | Premium Furniture',
  description: 'Premium Furniture Website',
};



export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${primaryFont.variable} ${headingFont.variable}`}>
      <body className="font-sans antialiased bg-white m-0 p-0">
        <SelectionProvider>{children}</SelectionProvider>
        <ClarityProvider />
      </body>
    </html>
  );
}