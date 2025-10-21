export const metadata = { title: "RD3 Golf", description: "RD3 Golf Teaching & Performance Center" };
import "./globals.css";
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body>{children}</body></html>);
}
