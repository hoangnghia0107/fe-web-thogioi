import Link from 'next/link';
import { ArrowRight, PaintBucket, Hammer, Shield, Home, Grid3X3, Building } from 'lucide-react';
import { publicApi } from '@/lib/api';
import CTASection from '@/components/home/CTASection';

export const metadata = {
  title: 'Dịch Vụ Xây Dựng - Sơn Nước, Thợ Hồ, Chống Thấm, Ốp Lát',
  description: 'Danh sách đầy đủ các dịch vụ xây dựng: sơn nước, thợ hồ, chống thấm, ốp lát gạch, cải tạo sửa chữa, xây dựng mới. Báo giá miễn phí.',
};

const iconMap = {
  'paint-roller': PaintBucket,
  'hammer': Hammer,
  'shield': Shield,
  'home': Home,
  'grid': Grid3X3,
  'building': Building,
};

async function getServices() {
  try { return await publicApi.getServices(); } catch { return []; }
}
async function getConfig() {
  try { return await publicApi.getConfig(); } catch { return {}; }
}

export default async function ServicesPage() {
  const [services, config] = await Promise.all([getServices(), getConfig()]);

  return (
    <>
      {/* Hero */}
      <section className="bg-dark-800 pt-32 pb-16">
        <div className="container-custom text-center">
          <p className="text-primary-400 text-sm font-semibold uppercase tracking-widest mb-3">Dịch vụ</p>
          <h1 className="font-heading font-black text-4xl md:text-5xl text-white mb-4">
            Giải Pháp Xây Dựng Toàn Diện
          </h1>
          <p className="text-dark-300 max-w-2xl mx-auto">
            Chúng tôi cung cấp đầy đủ các dịch vụ từ sơn nước, thợ hồ đến xây dựng mới, đáp ứng mọi nhu cầu của bạn.
          </p>
        </div>
      </section>

      {/* Services grid */}
      <section className="py-20 bg-gray-50">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => {
              const Icon = iconMap[service.icon] || Hammer;
              return (
                <article key={service.id} className="group card border border-gray-100 hover:border-primary-200">
                  <Link href={`/dich-vu/${service.slug}`} className="block p-8">
                    <div className="w-16 h-16 bg-primary-50 group-hover:bg-primary-600 rounded-2xl flex items-center justify-center mb-6 transition-colors duration-300">
                      <Icon size={32} className="text-primary-600 group-hover:text-white transition-colors duration-300" />
                    </div>
                    <h2 className="font-heading font-bold text-xl text-dark-800 mb-3 group-hover:text-primary-600 transition-colors">
                      {service.title}
                    </h2>
                    <p className="text-dark-400 leading-relaxed mb-5">{service.description}</p>
                    {service.price && (
                      <p className="text-primary-600 font-bold text-lg mb-4">{service.price}</p>
                    )}
                    <span className="flex items-center gap-2 text-primary-600 font-semibold group-hover:gap-3 transition-all">
                      Tìm hiểu thêm <ArrowRight size={16} />
                    </span>
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <CTASection config={config} />
    </>
  );
}
