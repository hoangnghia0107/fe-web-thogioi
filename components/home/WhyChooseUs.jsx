'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Clock, Shield, Star, Wrench, HeadphonesIcon, BadgeCheck } from 'lucide-react';

const reasons = [
  {
    icon: Clock,
    title: 'Đúng Tiến Độ',
    desc: 'Cam kết hoàn thành đúng thời gian đã thỏa thuận, không để khách hàng chờ đợi.',
  },
  {
    icon: Shield,
    title: 'Bảo Hành Dài Hạn',
    desc: 'Bảo hành công trình từ 12-36 tháng tùy loại dịch vụ, cam kết xử lý nếu phát sinh.',
  },
  {
    icon: Star,
    title: 'Chất Lượng Cao',
    desc: 'Sử dụng vật liệu chính hãng, kỹ thuật thi công chuẩn, đảm bảo thẩm mỹ và bền vững.',
  },
  {
    icon: Wrench,
    title: 'Thợ Lành Nghề',
    desc: 'Đội ngũ thợ có kinh nghiệm 5-15 năm, được đào tạo bài bản và làm việc chuyên nghiệp.',
  },
  {
    icon: HeadphonesIcon,
    title: 'Tư Vấn Tận Tâm',
    desc: 'Tư vấn miễn phí, báo giá chi tiết minh bạch, không phát sinh chi phí ẩn.',
  },
  {
    icon: BadgeCheck,
    title: 'Uy Tín Hàng Đầu',
    desc: 'Hơn 10 năm hoạt động với 1000+ khách hàng hài lòng, uy tín được kiểm chứng.',
  },
];

export default function WhyChooseUs() {
  const { ref, inView } = useInView({ triggerOnce: true });

  return (
    <section className="py-20 bg-dark-800 relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-grid opacity-5" />
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary-900/20 to-transparent" />

      <div className="container-custom relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-12" ref={ref}>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="text-primary-400 text-sm font-semibold uppercase tracking-widest mb-2"
          >
            Vì sao chọn chúng tôi
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="font-heading font-bold text-3xl md:text-4xl text-white mb-4"
          >
            Cam Kết Của Chúng Tôi
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="text-dark-300"
          >
            Chúng tôi không chỉ hoàn thành công việc, chúng tôi tạo ra sự khác biệt.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((r, i) => (
            <motion.div
              key={r.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group p-6 bg-dark-700/50 border border-dark-600 rounded-2xl hover:border-primary-600/50 hover:bg-dark-700 transition-all duration-300"
            >
              <div className="w-12 h-12 bg-primary-600/20 group-hover:bg-primary-600 rounded-xl flex items-center justify-center mb-4 transition-colors duration-300">
                <r.icon size={24} className="text-primary-400 group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="font-heading font-bold text-white text-base mb-2">{r.title}</h3>
              <p className="text-dark-300 text-sm leading-relaxed">{r.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
