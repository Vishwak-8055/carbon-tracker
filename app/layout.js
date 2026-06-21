import "./globals.css";

export const metadata = {
  title: "EcoTrace — Carbon Footprint Awareness Platform",
  description:
    "Understand, track, and reduce your carbon footprint through simple daily actions and personalized insights.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gradient-to-b from-leaf-50 to-white text-leaf-900 min-h-screen">
        {children}
      </body>
    </html>
  );
}
