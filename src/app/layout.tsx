"use client";
import "./globals.css";
import ClientLayout from "./ClientLayout/ClientLayout";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <ClientLayout>
          <div className="page-content">
            {children}
          </div>
        </ClientLayout>
      </body>
    </html>
  );
}
