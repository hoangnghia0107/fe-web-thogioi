import Hero from '@/components/home/Hero';
import StatsSection from '@/components/home/StatsSection';
import ServicesSection from '@/components/home/ServicesSection';
import ProjectsSection from '@/components/home/ProjectsSection';
import WhyChooseUs from '@/components/home/WhyChooseUs';
import TestimonialsSection from '@/components/home/TestimonialsSection';
import CTASection from '@/components/home/CTASection';
import { publicApi } from '@/lib/api';

export const metadata = {
  title: 'Trang Chủ - Dịch Vụ Xây Dựng, Sơn Nước, Thợ Hồ Chuyên Nghiệp',
  description: 'Công ty xây dựng uy tín cung cấp dịch vụ sơn nước, thợ hồ, chống thấm, ốp lát gạch, cải tạo nhà tại TP.HCM. Báo giá miễn phí trong 30 phút.',
};

async function getHomeData() {
  try {
    const [config, services, projectsRes, testimonials] = await Promise.all([
      publicApi.getConfig(),
      publicApi.getServices(),
      publicApi.getProjects({ limit: 6 }),
      publicApi.getTestimonials(),
    ]);
    return { config, services, projects: projectsRes?.data || [], testimonials };
  } catch {
    return { config: {}, services: [], projects: [], testimonials: [] };
  }
}

export default async function HomePage() {
  const { config, services, projects, testimonials } = await getHomeData();

  // JSON-LD structured data
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: config?.companyName || 'Thợ Giỏi',
    description: config?.description || 'Cung cấp dịch vụ xây dựng, sơn nước, thợ hồ chuyên nghiệp',
    telephone: config?.phone,
    email: config?.email,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'TP. Hồ Chí Minh',
      addressCountry: 'VN',
      streetAddress: config?.address,
    },
    openingHours: 'Mo-Sa 07:00-18:00',
    priceRange: '$$',
    '@id': process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
    url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero config={config} />
      <StatsSection config={config} />
      <ServicesSection services={services} />
      <ProjectsSection projects={projects} />
      <WhyChooseUs />
      <TestimonialsSection testimonials={testimonials} />
      <CTASection config={config} />
    </>
  );
}
