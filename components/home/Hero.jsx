'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Phone, ArrowRight, CheckCircle } from 'lucide-react';

const features = ['Đội ngũ thợ lành nghề 10+ năm', 'Báo giá miễn phí trong 30 phút', 'Bảo hành công trình dài hạn'];

export default function Hero({ config = {} }) {
  const title = config?.heroTitle || 'Kiến Tạo Không Gian\nNâng Tầm Cuộc Sống';
  const subtitle = config?.heroSubtitle || 'Đội ngũ thợ lành nghề - Cam kết chất lượng - Giá cả hợp lý';
  const phone = config?.phone || '0912 345 678';

  const titleLines = title.split('\n');

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-construction-texture" />
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-dark-900/90 via-dark-800/80 to-primary-900/70" />
        {/* Decorative grid */}
        <div className="absolute inset-0 bg-grid opacity-5" />
      </div>

      {/* Animated accent */}
      <div className="absolute -top-32 -right-32 w-96 h-96 bg-primary-600/10 rounded-full blur-3xl" />
      <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-primary-600/10 rounded-full blur-3xl" />

      <div className="container-custom relative z-10 pt-20 pb-16">
        <div className="max-w-3xl">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-primary-600/20 border border-primary-600/30 text-primary-400 px-4 py-2 rounded-full text-sm font-medium mb-6"
          >
            <span className="w-2 h-2 bg-primary-500 rounded-full animate-pulse" />
            Dịch vụ xây dựng chuyên nghiệp
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-heading font-black text-4xl md:text-5xl lg:text-6xl text-white leading-tight mb-6"
          >
            {titleLines.map((line, i) => (
              <span key={i} className="block">
                {i === 1 ? <span className="text-primary-400">{line}</span> : line}
              </span>
            ))}
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-white/70 text-lg md:text-xl mb-8 max-w-xl"
          >
            {subtitle}
          </motion.p>

          {/* Features */}
          <motion.ul
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row flex-wrap gap-3 mb-10"
          >
            {features.map((f) => (
              <li key={f} className="flex items-center gap-2 text-white/80 text-sm">
                <CheckCircle size={16} className="text-primary-400 flex-shrink-0" />
                {f}
              </li>
            ))}
          </motion.ul>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Link href="/lien-he" className="btn-primary text-base px-8 py-4">
              Nhận báo giá miễn phí
              <ArrowRight size={18} />
            </Link>
            <a
              href={`tel:${phone.replace(/\s/g, '')}`}
              className="btn-white text-base px-8 py-4"
            >
              <Phone size={18} />
              Gọi ngay: {phone}
            </a>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-white/40 text-xs">Cuộn xuống</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-5 h-8 border-2 border-white/20 rounded-full flex items-start justify-center p-1"
          >
            <div className="w-1 h-2 bg-white/40 rounded-full" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
