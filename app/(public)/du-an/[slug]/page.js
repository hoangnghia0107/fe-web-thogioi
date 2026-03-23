import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { MapPin, ArrowLeft, Square, Clock, User } from 'lucide-react';
import { publicApi, getImageUrl } from '@/lib/api';
import CTASection from '@/components/home/CTASection';
import { STATUS_LABELS, STATUS_COLORS } from '@/lib/utils';

export async function generateMetadata({ params }) {
  try {
    const project = await publicApi.getProject(params.slug);
    return {
      title: `${project.title} - Công Trình Xây Dựng`,
      description: project.description,
    };
  } catch {
    return { title: 'Dự án' };
  }
}

export default async function ProjectDetailPage({ params }) {
  let project, config;
  try {
    [project, config] = await Promise.all([publicApi.getProject(params.slug), publicApi.getConfig()]);
  } catch { notFound(); }

  if (!project) notFound();

  const images = (() => { try { return JSON.parse(project.images || '[]'); } catch { return []; } })();

  return (
    <>
      <section className="bg-dark-800 pt-32 pb-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-5" />
        <div className="container-custom relative z-10">
          <Link href="/du-an" className="inline-flex items-center gap-2 text-dark-400 hover:text-white transition-colors mb-6 text-sm">
            <ArrowLeft size={16} /> Quay lại dự án
          </Link>
          <div className="flex items-start gap-4 flex-wrap">
            <h1 className="font-heading font-black text-3xl md:text-4xl text-white flex-1 min-w-0">
              {project.title}
            </h1>
            <span className={STATUS_COLORS[project.status]}>{STATUS_LABELS[project.status]}</span>
          </div>
          <p className="text-dark-300 mt-3 max-w-2xl">{project.description}</p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Main content */}
            <div className="lg:col-span-2">
              {/* Images */}
              {images.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                  {images.map((img, i) => (
                    <div key={i} className={`relative rounded-2xl overflow-hidden ${i === 0 ? 'sm:col-span-2 h-72' : 'h-48'}`}>
                      <Image src={getImageUrl(img)} alt={`${project.title} - ảnh ${i + 1}`} fill className="object-cover" />
                    </div>
                  ))}
                </div>
              )}

              {/* Content */}
              {project.content && (
                <div className="prose max-w-none text-dark-600">
                  <h2 className="font-heading font-bold text-xl text-dark-800 mb-4">Mô tả chi tiết</h2>
                  <p className="whitespace-pre-wrap leading-relaxed">{project.content}</p>
                </div>
              )}
            </div>

            {/* Sidebar - project info */}
            <div className="lg:col-span-1">
              <div className="bg-gray-50 rounded-2xl p-6 sticky top-24">
                <h2 className="font-heading font-bold text-dark-800 mb-5">Thông tin dự án</h2>
                <ul className="space-y-4">
                  {project.client && (
                    <li className="flex items-start gap-3">
                      <User size={16} className="text-primary-600 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-xs text-dark-400 mb-0.5">Chủ đầu tư</p>
                        <p className="text-dark-700 text-sm font-medium">{project.client}</p>
                      </div>
                    </li>
                  )}
                  {project.location && (
                    <li className="flex items-start gap-3">
                      <MapPin size={16} className="text-primary-600 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-xs text-dark-400 mb-0.5">Địa điểm</p>
                        <p className="text-dark-700 text-sm font-medium">{project.location}</p>
                      </div>
                    </li>
                  )}
                  {project.area && (
                    <li className="flex items-start gap-3">
                      <Square size={16} className="text-primary-600 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-xs text-dark-400 mb-0.5">Diện tích</p>
                        <p className="text-dark-700 text-sm font-medium">{project.area} m²</p>
                      </div>
                    </li>
                  )}
                  {project.duration && (
                    <li className="flex items-start gap-3">
                      <Clock size={16} className="text-primary-600 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-xs text-dark-400 mb-0.5">Thời gian thi công</p>
                        <p className="text-dark-700 text-sm font-medium">{project.duration}</p>
                      </div>
                    </li>
                  )}
                  {project.service && (
                    <li className="pt-3 border-t border-gray-200">
                      <p className="text-xs text-dark-400 mb-1">Loại dịch vụ</p>
                      <Link href={`/dich-vu/${project.service.slug}`} className="text-primary-600 font-semibold text-sm hover:underline">
                        {project.service.title}
                      </Link>
                    </li>
                  )}
                </ul>
                <Link href="/lien-he" className="btn-primary w-full justify-center mt-6">
                  Yêu cầu báo giá tương tự
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection config={config} />
    </>
  );
}
