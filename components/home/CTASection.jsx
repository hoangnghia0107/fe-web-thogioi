'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Phone, MessageSquare } from 'lucide-react';

export default function CTASection({ config = {} }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });
  const phone = config?.phone || '0912 345 678';
  const zalo = config?.zalo;

  return (
    <section className="py-20 bg-primary-600 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-10" />
      <div className="absolute -top-24 -right-24 w-80 h-80 bg-primary-500/30 rounded-full blur-3xl" />
      <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-primary-700/30 rounded-full blur-3xl" />

      <div className="container-custom relative z-10 text-center" ref={ref}>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="font-heading font-black text-3xl md:text-4xl lg:text-5xl text-white mb-4"
        >
          Sẵn sàng bắt đầu dự án?
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1 }}
          className="text-white/80 text-lg max-w-xl mx-auto mb-8"
        >
          Liên hệ ngay để được tư vấn miễn phí và nhận báo giá chi tiết trong 30 phút!
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link href="/lien-he" className="btn-white text-base px-8 py-4">
            <MessageSquare size={18} />
            Gửi yêu cầu báo giá
          </Link>
          <a
            href={`tel:${phone.replace(/\s/g, '')}`}
            className="inline-flex items-center gap-2 border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-base hover:bg-white/10 transition-colors active:scale-95"
          >
            <Phone size={18} />
            Gọi: {phone}
          </a>
          {zalo && (
            <a
              href={`https://zalo.me/${zalo}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold text-base transition-colors active:scale-95"
            >
              Chat Zalo
            </a>
          )}
        </motion.div>
      </div>
    </section>
  );
}
