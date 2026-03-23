'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { MapPin, ArrowRight } from 'lucide-react';
import { getImageUrl } from '@/lib/api';
import { STATUS_LABELS, STATUS_COLORS } from '@/lib/utils';

function ProjectCard({ project, index }) {
  const { ref, inView } = useInView({ triggerOnce: true });
  const images = (() => { try { return JSON.parse(project.images || '[]'); } catch { return []; } })();
  const firstImage = images[0];

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group card"
    >
      <Link href={`/du-an/${project.slug}`}>
        <div className="relative h-52 bg-gray-200 overflow-hidden">
          {firstImage ? (
            <Image
              src={getImageUrl(firstImage)}
              alt={project.title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
              <span className="text-gray-400 text-sm">Chưa có ảnh</span>
            </div>
          )}
          <div className="absolute top-3 left-3">
            <span className={STATUS_COLORS[project.status]}>{STATUS_LABELS[project.status]}</span>
          </div>
        </div>
        <div className="p-5">
          <h3 className="font-heading font-bold text-base text-dark-800 mb-2 group-hover:text-primary-600 transition-colors line-clamp-2">
            {project.title}
          </h3>
          {project.location && (
            <p className="flex items-center gap-1.5 text-dark-400 text-xs mb-2">
              <MapPin size={12} className="text-primary-600" />
              {project.location}
            </p>
          )}
          <p className="text-dark-400 text-sm line-clamp-2">{project.description}</p>
          {project.area && (
            <p className="text-primary-600 text-sm font-semibold mt-2">{project.area} m²</p>
          )}
        </div>
      </Link>
    </motion.article>
  );
}

export default function ProjectsSection({ projects = [] }) {
  const { ref, inView } = useInView({ triggerOnce: true });

  return (
    <section className="py-20 bg-white">
      <div className="container-custom">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-12 gap-4" ref={ref}>
          <div>
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              className="section-subtitle mb-2"
            >
              Portfolio
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 }}
              className="section-title"
            >
              Công Trình Nổi Bật
            </motion.h2>
          </div>
          <Link href="/du-an" className="btn-outline flex-shrink-0">
            Xem tất cả
            <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.slice(0, 6).map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
