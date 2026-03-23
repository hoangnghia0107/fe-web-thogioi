'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ArrowRight, PaintBucket, Hammer, Shield, Home, Grid3X3, Building } from 'lucide-react';

const iconMap = {
  'paint-roller': PaintBucket,
  'hammer': Hammer,
  'shield': Shield,
  'home': Home,
  'grid': Grid3X3,
  'building': Building,
};

function ServiceCard({ service, index }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const Icon = iconMap[service.icon] || Hammer;

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group card border border-gray-100 hover:border-primary-200"
    >
      <Link href={`/dich-vu/${service.slug}`} className="block p-6">
        <div className="w-14 h-14 bg-primary-50 group-hover:bg-primary-600 rounded-2xl flex items-center justify-center mb-5 transition-colors duration-300">
          <Icon size={28} className="text-primary-600 group-hover:text-white transition-colors duration-300" />
        </div>
        <h3 className="font-heading font-bold text-lg text-dark-800 mb-2 group-hover:text-primary-600 transition-colors">
          {service.title}
        </h3>
        <p className="text-dark-400 text-sm leading-relaxed mb-4 line-clamp-3">
          {service.description}
        </p>
        {service.price && (
          <p className="text-primary-600 font-semibold text-sm mb-4">{service.price}</p>
        )}
        <span className="flex items-center gap-1 text-primary-600 text-sm font-semibold group-hover:gap-2 transition-all">
          Xem chi tiết <ArrowRight size={14} />
        </span>
      </Link>
    </motion.article>
  );
}

export default function ServicesSection({ services = [] }) {
  const { ref, inView } = useInView({ triggerOnce: true });

  return (
    <section className="py-20 bg-gray-50">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12" ref={ref}>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="section-subtitle mb-2"
          >
            Dịch vụ của chúng tôi
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="section-title mb-4"
          >
            Giải Pháp Xây Dựng Toàn Diện
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="text-dark-400"
          >
            Chúng tôi cung cấp đầy đủ các dịch vụ từ sơn nước, thợ hồ đến xây dựng mới với đội ngũ chuyên nghiệp.
          </motion.p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <ServiceCard key={service.id} service={service} index={i} />
          ))}
        </div>

        <div className="text-center mt-10">
          <Link href="/dich-vu" className="btn-outline">
            Xem tất cả dịch vụ
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
