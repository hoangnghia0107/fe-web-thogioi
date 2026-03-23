import Image from 'next/image';
import Link from 'next/link';
import { MapPin } from 'lucide-react';
import { publicApi, getImageUrl } from '@/lib/api';
import CTASection from '@/components/home/CTASection';
import { STATUS_LABELS, STATUS_COLORS } from '@/lib/utils';

export const metadata = {
  title: 'Dự Án - Portfolio Công Trình Xây Dựng',
  description: 'Xem các dự án và công trình đã thực hiện: biệt thự, căn hộ, văn phòng, trường học. Sơn nước, chống thấm, ốp lát, xây dựng mới.',
};

async function getData() {
  try {
    const [res, config] = await Promise.all([
      publicApi.getProjects({ limit: 100 }),
      publicApi.getConfig(),
    ]);
    return { projects: res?.data || [], config };
  } catch { return { projects: [], config: {} }; }
}

export default async function ProjectsPage() {
  const { projects, config } = await getData();

  return (
    <>
      <section className="bg-dark-800 pt-32 pb-16">
        <div className="container-custom text-center">
          <p className="text-primary-400 text-sm font-semibold uppercase tracking-widest mb-3">Portfolio</p>
          <h1 className="font-heading font-black text-4xl md:text-5xl text-white mb-4">Công Trình Đã Thực Hiện</h1>
          <p className="text-dark-300 max-w-2xl mx-auto">
            Hơn 500 công trình lớn nhỏ trên khắp TP.HCM và các tỉnh lân cận, mỗi công trình là một dấu ấn chất lượng.
          </p>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          {projects.length === 0 ? (
            <p className="text-center text-dark-400 py-16">Chưa có dự án nào.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project) => {
                const images = (() => { try { return JSON.parse(project.images || '[]'); } catch { return []; } })();
                const firstImage = images[0];
                return (
                  <article key={project.id} className="group card">
                    <Link href={`/du-an/${project.slug}`}>
                      <div className="relative h-52 bg-gray-200 overflow-hidden">
                        {firstImage ? (
                          <Image src={getImageUrl(firstImage)} alt={project.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                        ) : (
                          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-gray-200 to-gray-300">
                            <span className="text-gray-400 text-sm">Chưa có ảnh</span>
                          </div>
                        )}
                        <div className="absolute top-3 left-3">
                          <span className={STATUS_COLORS[project.status]}>{STATUS_LABELS[project.status]}</span>
                        </div>
                        {project.service && (
                          <div className="absolute bottom-3 left-3">
                            <span className="bg-dark-800/80 text-white text-xs px-2 py-1 rounded-full">{project.service.title}</span>
                          </div>
                        )}
                      </div>
                      <div className="p-5">
                        <h2 className="font-heading font-bold text-base text-dark-800 group-hover:text-primary-600 transition-colors mb-2 line-clamp-2">
                          {project.title}
                        </h2>
                        {project.location && (
                          <p className="flex items-center gap-1.5 text-dark-400 text-xs mb-2">
                            <MapPin size={12} className="text-primary-600" /> {project.location}
                          </p>
                        )}
                        <p className="text-dark-400 text-sm line-clamp-2">{project.description}</p>
                        <div className="flex gap-3 mt-3 text-xs text-dark-400">
                          {project.area && <span>{project.area} m²</span>}
                          {project.duration && <span>· {project.duration}</span>}
                          {project.client && <span>· {project.client}</span>}
                        </div>
                      </div>
                    </Link>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <CTASection config={config} />
    </>
  );
}
