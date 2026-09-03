import "./globals.css";
import Navbar from "../components/Navbar";
import ChatWidget from "@/components/ChatWidget";

// body ke andar add karo
<ChatWidget />
export const metadata = { title: "My Store" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <ChatWidget />
        <main className="p-6">{children}</main>
      </body>
    </html>
  );
}