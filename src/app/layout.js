import "./globals.css";
export const metadata = {
  title: "bornZ",
  description: "Grow Together",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
