import Link from 'next/link';
import { Phone, Mail, MapPin, Clock, Facebook, MessageCircle } from 'lucide-react';

const services = ['Sơn Nước', 'Thợ Hồ - Xây Tô', 'Chống Thấm', 'Cải Tạo - Sửa Chữa', 'Ốp Lát Gạch', 'Xây Dựng Mới'];

export default function Footer({ config = {} }) {
  const companyName = config?.companyName || 'Thợ Giỏi';
  const phone = config?.phone || '0912 345 678';
  const email = config?.email || 'contact@xaydung.vn';
  const address = config?.address || '123 Đường ABC, TP.HCM';
  const workingHours = config?.workingHours || 'Thứ 2 - Thứ 7: 7:00 - 18:00';

  return (
    <footer className="bg-dark-800 text-white">
      {/* Top bar */}
      <div className="bg-primary-600 py-4">
        <div className="container-custom flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-heading font-bold text-lg">Tư vấn miễn phí - Báo giá nhanh 30 phút!</p>
          <a
            href={`tel:${phone.replace(/\s/g, '')}`}
            className="flex items-center gap-2 bg-white text-primary-600 px-6 py-2 rounded-full font-bold text-lg hover:bg-gray-50 transition-colors"
          >
            <Phone size={20} />
            {phone}
          </a>
        </div>
      </div>

      {/* Main footer */}
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company info */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block mb-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/logo_web.png"
                alt={companyName}
                className="h-12 w-auto object-contain brightness-0 invert"
              />
            </Link>
            <p className="text-dark-300 text-sm leading-relaxed mb-4">
              {config?.description || 'Cung cấp dịch vụ xây dựng, sơn nước, thợ hồ uy tín với đội ngũ lành nghề và cam kết chất lượng.'}
            </p>
            <div className="flex gap-3">
              {config?.facebook && (
                <a href={config.facebook} target="_blank" rel="noopener noreferrer"
                  className="w-9 h-9 bg-dark-700 rounded-lg flex items-center justify-center hover:bg-primary-600 transition-colors">
                  <Facebook size={16} />
                </a>
              )}
              {config?.zalo && (
                <a href={`https://zalo.me/${config.zalo}`} target="_blank" rel="noopener noreferrer"
                  className="w-9 h-9 bg-dark-700 rounded-lg flex items-center justify-center hover:bg-primary-600 transition-colors">
                  <MessageCircle size={16} />
                </a>
              )}
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-heading font-bold text-base mb-4 text-white">Dịch Vụ</h3>
            <ul className="space-y-2">
              {services.map((s) => (
                <li key={s}>
                  <Link
                    href="/dich-vu"
                    className="text-dark-300 text-sm hover:text-primary-400 transition-colors flex items-center gap-2"
                  >
                    <span className="w-1 h-1 bg-primary-600 rounded-full flex-shrink-0" />
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-heading font-bold text-base mb-4 text-white">Liên Kết Nhanh</h3>
            <ul className="space-y-2">
              {[
                { label: 'Về chúng tôi', href: '/ve-chung-toi' },
                { label: 'Dự án nổi bật', href: '/du-an' },
                { label: 'Đội ngũ thợ', href: '/doi-ngu' },
                { label: 'Tin tức', href: '/blog' },
                { label: 'Liên hệ / Báo giá', href: '/lien-he' },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-dark-300 text-sm hover:text-primary-400 transition-colors flex items-center gap-2">
                    <span className="w-1 h-1 bg-primary-600 rounded-full flex-shrink-0" />
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-heading font-bold text-base mb-4 text-white">Liên Hệ</h3>
            <ul className="space-y-3">
              <li>
                <a href={`tel:${phone.replace(/\s/g, '')}`} className="flex items-start gap-3 text-dark-300 hover:text-primary-400 transition-colors">
                  <Phone size={16} className="mt-0.5 flex-shrink-0 text-primary-600" />
                  <span className="text-sm">{phone}</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${email}`} className="flex items-start gap-3 text-dark-300 hover:text-primary-400 transition-colors">
                  <Mail size={16} className="mt-0.5 flex-shrink-0 text-primary-600" />
                  <span className="text-sm">{email}</span>
                </a>
              </li>
              <li className="flex items-start gap-3 text-dark-300">
                <MapPin size={16} className="mt-0.5 flex-shrink-0 text-primary-600" />
                <span className="text-sm">{address}</span>
              </li>
              <li className="flex items-start gap-3 text-dark-300">
                <Clock size={16} className="mt-0.5 flex-shrink-0 text-primary-600" />
                <span className="text-sm">{workingHours}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-dark-700 py-4">
        <div className="container-custom flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-dark-400 text-xs">
            © {new Date().getFullYear()} {companyName}. Tất cả quyền được bảo lưu.
          </p>
          <p className="text-dark-500 text-xs">
            Thiết kế bởi đội ngũ chuyên nghiệp
          </p>
        </div>
      </div>
    </footer>
  );
}
