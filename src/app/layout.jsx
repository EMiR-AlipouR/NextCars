import "./globals.css";
import Layout from "../components/layout/Layout.jsx";
export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`h-full antialiased`}>
      <body className=" ">
        <Layout>{children}</Layout>
      </body>
    </html>
  );
}
