import { publicApi } from '@/lib/api';
import CTASection from '@/components/home/CTASection';
import { CheckCircle2, Target, Eye, Heart } from 'lucide-react';

export const metadata = {
  title: 'Về Chúng Tôi - Thợ Giỏi',
  description: 'Tìm hiểu về công ty xây dựng của chúng tôi: lịch sử hình thành, sứ mệnh, tầm nhìn và đội ngũ lãnh đạo.',
};

const milestones = [
  { year: '2014', title: 'Thành lập công ty', desc: 'Bắt đầu với đội ngũ 5 người, chuyên sơn nước nhỏ lẻ.' },
  { year: '2016', title: 'Mở rộng dịch vụ', desc: 'Thêm dịch vụ thợ hồ, ốp lát gạch và chống thấm.' },
  { year: '2018', title: '100 công trình', desc: 'Hoàn thành công trình thứ 100, mở rộng đội ngũ lên 20 người.' },
  { year: '2020', title: 'Đối tác chiến lược', desc: 'Ký kết hợp đồng với nhiều chủ đầu tư và tổng thầu lớn.' },
  { year: '2022', title: '500 công trình', desc: 'Dấu mốc 500 công trình hoàn thành trên toàn khu vực.' },
  { year: '2024', title: 'Hiện tại', desc: 'Hơn 50 thợ lành nghề, phục vụ 1000+ khách hàng hài lòng.' },
];

export default async function AboutPage() {
  let config = {};
  try { config = await publicApi.getConfig(); } catch {}

  return (
    <>
      {/* Hero */}
      <section className="bg-dark-800 pt-32 pb-16">
        <div className="container-custom">
          <p className="text-primary-400 text-sm font-semibold uppercase tracking-widest mb-3">Về chúng tôi</p>
          <h1 className="font-heading font-black text-4xl md:text-5xl text-white mb-4 max-w-2xl">
            Hơn 10 Năm Kiến Tạo Nên Những Công Trình Bền Vững
          </h1>
          <p className="text-dark-300 max-w-2xl text-lg">
            Chúng tôi không chỉ xây dựng những công trình - chúng tôi tạo ra không gian sống và làm việc tốt hơn cho người Việt Nam.
          </p>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Target, title: 'Sứ Mệnh', color: 'bg-primary-50 text-primary-600', desc: 'Cung cấp dịch vụ xây dựng chất lượng cao, giúp mọi gia đình và doanh nghiệp có được không gian sống, làm việc ưng ý với chi phí hợp lý.' },
              { icon: Eye, title: 'Tầm Nhìn', color: 'bg-blue-50 text-blue-600', desc: 'Trở thành đơn vị cung cấp dịch vụ xây dựng và nhân công uy tín hàng đầu tại TP.HCM và các tỉnh phía Nam.' },
              { icon: Heart, title: 'Giá Trị Cốt Lõi', color: 'bg-green-50 text-green-600', desc: 'Uy tín - Chất lượng - Chuyên nghiệp - Tận tâm. Chúng tôi đặt sự hài lòng của khách hàng lên hàng đầu trong mọi quyết định.' },
            ].map((item) => (
              <div key={item.title} className="p-8 bg-gray-50 rounded-2xl">
                <div className={`w-14 h-14 ${item.color} bg-opacity-10 rounded-2xl flex items-center justify-center mb-5`}>
                  <item.icon size={28} />
                </div>
                <h2 className="font-heading font-bold text-xl text-dark-800 mb-3">{item.title}</h2>
                <p className="text-dark-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <h2 className="section-title text-center mb-12">Hành Trình Phát Triển</h2>
          <div className="relative">
            <div className="absolute left-1/2 -translate-x-0.5 top-0 bottom-0 w-0.5 bg-primary-200 hidden md:block" />
            <div className="space-y-8">
              {milestones.map((m, i) => (
                <div key={m.year} className={`flex flex-col md:flex-row items-start gap-4 md:gap-8 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  <div className={`flex-1 ${i % 2 === 0 ? 'md:text-right' : ''}`}>
                    <div className={`inline-block p-5 bg-white rounded-2xl shadow-sm border border-gray-100 ${i % 2 === 0 ? '' : ''}`}>
                      <p className="font-heading font-bold text-primary-600 text-sm mb-1">{m.year}</p>
                      <h3 className="font-heading font-bold text-dark-800 mb-2">{m.title}</h3>
                      <p className="text-dark-400 text-sm">{m.desc}</p>
                    </div>
                  </div>
                  <div className="hidden md:flex items-center justify-center w-10 flex-shrink-0">
                    <div className="w-4 h-4 bg-primary-600 rounded-full border-4 border-white shadow-md" />
                  </div>
                  <div className="flex-1" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why us */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="section-subtitle mb-2">Cam kết của chúng tôi</p>
              <h2 className="section-title mb-6">Chúng Tôi Khác Biệt Như Thế Nào?</h2>
              <ul className="space-y-4">
                {[
                  'Đội ngũ thợ được đào tạo bài bản, kiểm định tay nghề định kỳ',
                  'Sử dụng 100% vật liệu chính hãng, có nguồn gốc rõ ràng',
                  'Quy trình thi công chuyên nghiệp, tuân thủ đúng kỹ thuật',
                  'Báo giá minh bạch, không phát sinh chi phí ẩn',
                  'Bảo hành công trình từ 12 đến 36 tháng',
                  'Hỗ trợ sau bán hàng 24/7, xử lý nhanh mọi phát sinh',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 size={18} className="text-primary-600 mt-0.5 flex-shrink-0" />
                    <span className="text-dark-600">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-primary-600 rounded-3xl p-10 text-white">
              <p className="font-heading font-bold text-5xl mb-2">10+</p>
              <p className="text-white/80 mb-6">Năm kinh nghiệm trong ngành xây dựng</p>
              <div className="grid grid-cols-2 gap-6 pt-6 border-t border-white/20">
                {[
                  { value: '500+', label: 'Công trình hoàn thành' },
                  { value: '50+', label: 'Thợ lành nghề' },
                  { value: '1000+', label: 'Khách hàng hài lòng' },
                  { value: '100%', label: 'Cam kết chất lượng' },
                ].map((s) => (
                  <div key={s.label}>
                    <p className="font-heading font-black text-2xl">{s.value}</p>
                    <p className="text-white/70 text-xs mt-1">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection config={config} />
    </>
  );
}
