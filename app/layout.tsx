import "./globals.css";
import Header from "../components/Header";

export const metadata = {
  title: "TANGEDCO Smart Bill Calculator",
  description: "Calculate TANGEDCO bills, analyze consumption and savings."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 dark:bg-[#02181A] text-gray-900 dark:text-gray-100 min-h-screen">
        <Header />
        <main className="max-w-6xl mx-auto p-6">{children}</main>
      </body>
    </html>
  );
}
