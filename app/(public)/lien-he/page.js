import { publicApi } from '@/lib/api';
import ContactForm from '@/components/shared/ContactForm';
import { Phone, Mail, MapPin, Clock, MessageCircle } from 'lucide-react';

export const metadata = {
  title: 'Liên Hệ - Báo Giá Miễn Phí',
  description: 'Liên hệ với chúng tôi để được tư vấn miễn phí và nhận báo giá chi tiết trong 30 phút. Gọi ngay hoặc điền form báo giá.',
};

async function getConfig() {
  try { return await publicApi.getConfig(); } catch { return {}; }
}
async function getServices() {
  try { return await publicApi.getServices(); } catch { return []; }
}

export default async function ContactPage() {
  const [config, services] = await Promise.all([getConfig(), getServices()]);

  return (
    <>
      <section className="bg-dark-800 pt-32 pb-16">
        <div className="container-custom text-center">
          <p className="text-primary-400 text-sm font-semibold uppercase tracking-widest mb-3">Liên hệ</p>
          <h1 className="font-heading font-black text-4xl md:text-5xl text-white mb-4">Nhận Báo Giá Miễn Phí</h1>
          <p className="text-dark-300 max-w-xl mx-auto">
            Điền thông tin bên dưới hoặc gọi trực tiếp để được tư vấn và báo giá chi tiết trong 30 phút.
          </p>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Contact info */}
            <div className="space-y-6">
              <div className="bg-white rounded-2xl p-6 border border-gray-100">
                <h2 className="font-heading font-bold text-dark-800 mb-5">Thông Tin Liên Hệ</h2>
                <ul className="space-y-4">
                  {[
                    { icon: Phone, label: 'Điện thoại', value: config?.phone, href: `tel:${(config?.phone || '').replace(/\s/g, '')}` },
                    { icon: Mail, label: 'Email', value: config?.email, href: `mailto:${config?.email}` },
                    { icon: MapPin, label: 'Địa chỉ', value: config?.address },
                    { icon: Clock, label: 'Giờ làm việc', value: config?.workingHours },
                  ].filter(i => i.value).map((item) => (
                    <li key={item.label} className="flex items-start gap-3">
                      <div className="w-9 h-9 bg-primary-50 rounded-lg flex items-center justify-center flex-shrink-0">
                        <item.icon size={16} className="text-primary-600" />
                      </div>
                      <div>
                        <p className="text-xs text-dark-400 mb-0.5">{item.label}</p>
                        {item.href ? (
                          <a href={item.href} className="text-dark-700 text-sm font-medium hover:text-primary-600 transition-colors">
                            {item.value}
                          </a>
                        ) : (
                          <p className="text-dark-700 text-sm font-medium">{item.value}</p>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Quick contact */}
              <div className="bg-primary-600 rounded-2xl p-6 text-white">
                <h3 className="font-heading font-bold mb-4">Liên Hệ Nhanh</h3>
                <div className="space-y-3">
                  <a
                    href={`tel:${(config?.phone || '').replace(/\s/g, '')}`}
                    className="flex items-center gap-3 bg-white/10 hover:bg-white/20 rounded-xl p-3 transition-colors"
                  >
                    <Phone size={18} />
                    <span className="font-semibold">{config?.phone || '0912 345 678'}</span>
                  </a>
                  {config?.zalo && (
                    <a
                      href={`https://zalo.me/${config.zalo}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 bg-blue-500/80 hover:bg-blue-500 rounded-xl p-3 transition-colors"
                    >
                      <MessageCircle size={18} />
                      <span className="font-semibold">Chat Zalo</span>
                    </a>
                  )}
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl p-8 border border-gray-100">
                <h2 className="font-heading font-bold text-xl text-dark-800 mb-6">Gửi Yêu Cầu Báo Giá</h2>
                <ContactForm services={services} />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
