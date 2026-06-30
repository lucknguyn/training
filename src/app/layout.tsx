import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CHAM TA Training Hub - Cổng Đào Tạo Trợ Giảng CHAM",
  description:
    "Tổng hợp nội dung đào tạo trợ giảng CHAM TOEIC. Xem nội dung buổi đào tạo, văn hóa doanh nghiệp, khóa học, quiz ôn tập và nhiều hơn nữa.",
  keywords: [
    "CHAM TOEIC",
    "trợ giảng",
    "đào tạo",
    "training hub",
    "TOEIC",
    "CHAMPION",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
