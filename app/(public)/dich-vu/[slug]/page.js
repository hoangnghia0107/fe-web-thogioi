import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { MapPin, ArrowLeft } from 'lucide-react';
import { publicApi, getImageUrl } from '@/lib/api';
import CTASection from '@/components/home/CTASection';

export async function generateMetadata({ params }) {
  try {
    const service = await publicApi.getService(params.slug);
    return {
      title: `${service.title} - Dịch Vụ Xây Dựng Chuyên Nghiệp`,
      description: service.description,
    };
  } catch {
    return { title: 'Dịch vụ' };
  }
}

export default async function ServiceDetailPage({ params }) {
  let service, config;
  try {
    [service, config] = await Promise.all([
      publicApi.getService(params.slug),
      publicApi.getConfig(),
    ]);
  } catch {
    notFound();
  }

  if (!service) notFound();

  return (
    <>
      {/* Hero */}
      <section className="bg-dark-800 pt-32 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-5" />
        <div className="container-custom relative z-10">
          <Link href="/dich-vu" className="inline-flex items-center gap-2 text-dark-400 hover:text-white transition-colors mb-6 text-sm">
            <ArrowLeft size={16} /> Quay lại dịch vụ
          </Link>
          <h1 className="font-heading font-black text-4xl md:text-5xl text-white mb-4">{service.title}</h1>
          <p className="text-dark-300 max-w-2xl text-lg">{service.description}</p>
          {service.price && (
            <div className="inline-flex items-center gap-2 bg-primary-600 text-white px-5 py-2 rounded-full font-bold mt-4">
              {service.price}
            </div>
          )}
        </div>
      </section>

      {/* Content */}
      {service.content && (
        <section className="py-16 bg-white">
          <div className="container-custom max-w-4xl">
            {service.image && (
              <div className="relative h-80 rounded-2xl overflow-hidden mb-8">
                <Image src={getImageUrl(service.image)} alt={service.title} fill className="object-cover" />
              </div>
            )}
            <div className="prose prose-lg max-w-none text-dark-600">
              <p className="whitespace-pre-wrap">{service.content}</p>
            </div>
          </div>
        </section>
      )}

      {/* Related projects */}
      {service.projects?.length > 0 && (
        <section className="py-16 bg-gray-50">
          <div className="container-custom">
            <h2 className="section-title mb-8">Dự Án Liên Quan</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {service.projects.map((project) => (
                <Link key={project.id} href={`/du-an/${project.slug}`} className="group card border border-gray-100">
                  <div className="p-5">
                    <h3 className="font-heading font-bold text-base text-dark-800 group-hover:text-primary-600 transition-colors mb-2">
                      {project.title}
                    </h3>
                    {project.location && (
                      <p className="flex items-center gap-1.5 text-dark-400 text-xs">
                        <MapPin size={12} /> {project.location}
                      </p>
                    )}
                    <p className="text-dark-400 text-sm mt-2 line-clamp-2">{project.description}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CTASection config={config} />
    </>
  );
}
