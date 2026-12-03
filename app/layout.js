import Navbar from "./components/Navbar";
import "./globals.css";

export const metadata = {
  title: "Rasul Lapay. | Portfolio",
  description: "My personal portfolio",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
        <footer>© Rasul Lapay</footer>
      </body>
    </html>
  );
}