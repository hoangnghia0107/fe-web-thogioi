import './globals.css';
import Providers from '@/components/Providers';

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: {
    default: 'Thợ Giỏi - Sơn Nước, Thợ Hồ Chuyên Nghiệp',
    template: '%s | Thợ Giỏi',
  },
  description: 'Cung cấp dịch vụ xây dựng, sơn nước, thợ hồ, chống thấm, ốp lát gạch chuyên nghiệp tại TP.HCM và các tỉnh lân cận. Đội ngũ lành nghề, uy tín, giá hợp lý.',
  keywords: ['xây dựng', 'sơn nước', 'thợ hồ', 'chống thấm', 'ốp lát gạch', 'cải tạo nhà', 'TP.HCM'],
  openGraph: {
    type: 'website',
    locale: 'vi_VN',
    siteName: 'Thợ Giỏi',
  },
  twitter: {
    card: 'summary_large_image',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Montserrat:wght@600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
