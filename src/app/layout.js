import Navbar from "@/components/Navbar";
import "./globals.css";
import Providers from "./providers";

export const metadata = {
  title: "The Gift Shop",
  description: "Custom Gifts for Every Occasion",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <Providers style={{ padding: "1rem" }}>{children}</Providers>
      </body>
    </html>
  );
}
