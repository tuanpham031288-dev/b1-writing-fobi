export const metadata = {
  title: 'FOBI Language Testing System - B1',
  description: 'Hệ thống luyện thi B1 NNKC',
};

export default function RootLayout({ children }) {
  return (
    <html lang="vi">
      <head>
        <script src="https://cdn.tailwindcss.com"></script>
      </head>
      <body className="m-0 p-0">{children}</body>
    </html>
  );
}
