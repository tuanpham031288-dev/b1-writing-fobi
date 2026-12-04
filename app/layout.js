export const metadata = {
  title: 'FOBI - Hệ thống luyện thi Writing B1',
  description: 'Phòng thi giả lập kỹ năng Viết B1 NNKC - Thầy Phạm Thanh Tuấn',
};

export default function RootLayout({ children }) {
  return (
    <html lang="vi">
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  );
}
