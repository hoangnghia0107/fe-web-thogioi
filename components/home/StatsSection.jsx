'use client';

import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';
import { Award, Briefcase, Users, ThumbsUp } from 'lucide-react';

export default function StatsSection({ config = {} }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  const stats = [
    { icon: Award, value: config?.yearsExperience || '10', suffix: '+', label: 'Năm kinh nghiệm' },
    { icon: Briefcase, value: config?.projectsCompleted || '500', suffix: '+', label: 'Công trình hoàn thành' },
    { icon: Users, value: config?.workersCount || '50', suffix: '+', label: 'Thợ lành nghề' },
    { icon: ThumbsUp, value: config?.clientsSatisfied || '1000', suffix: '+', label: 'Khách hàng hài lòng' },
  ];

  return (
    <section className="bg-primary-600 py-14" ref={ref}>
      <div className="container-custom">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center text-white"
            >
              <div className="inline-flex items-center justify-center w-14 h-14 bg-white/10 rounded-2xl mb-4">
                <stat.icon size={28} className="text-white" />
              </div>
              <div className="font-heading font-black text-4xl md:text-5xl">
                {stat.value}
                <span className="text-primary-200">{stat.suffix}</span>
              </div>
              <p className="text-white/80 text-sm mt-1 font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
