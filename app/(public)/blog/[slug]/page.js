import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { publicApi, getImageUrl } from '@/lib/api';
import { formatDate } from '@/lib/utils';
import { ArrowLeft, Calendar } from 'lucide-react';
import CTASection from '@/components/home/CTASection';

export async function generateMetadata({ params }) {
  try {
    const post = await publicApi.getBlogPost(params.slug);
    return {
      title: post.title,
      description: post.excerpt || post.title,
      openGraph: post.thumbnail ? { images: [{ url: getImageUrl(post.thumbnail) }] } : undefined,
    };
  } catch {
    return { title: 'Bài viết' };
  }
}

export default async function BlogDetailPage({ params }) {
  let post, config;
  try {
    [post, config] = await Promise.all([publicApi.getBlogPost(params.slug), publicApi.getConfig()]);
  } catch { notFound(); }

  if (!post || !post.isPublished) notFound();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.createdAt,
    dateModified: post.updatedAt,
    image: post.thumbnail ? getImageUrl(post.thumbnail) : undefined,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="bg-dark-800 pt-32 pb-12">
        <div className="container-custom max-w-4xl">
          <Link href="/blog" className="inline-flex items-center gap-2 text-dark-400 hover:text-white transition-colors mb-6 text-sm">
            <ArrowLeft size={16} /> Quay lại blog
          </Link>
          <div className="flex items-center gap-2 text-dark-400 text-sm mb-4">
            <Calendar size={14} />
            {formatDate(post.createdAt)}
          </div>
          <h1 className="font-heading font-black text-3xl md:text-4xl text-white">{post.title}</h1>
          {post.excerpt && <p className="text-dark-300 mt-3 text-lg">{post.excerpt}</p>}
        </div>
      </section>

      <article className="py-12 bg-white">
        <div className="container-custom max-w-4xl">
          {post.thumbnail && (
            <div className="relative h-96 rounded-2xl overflow-hidden mb-10">
              <Image src={getImageUrl(post.thumbnail)} alt={post.title} fill className="object-cover" />
            </div>
          )}
          <div className="prose prose-lg max-w-none text-dark-600 leading-relaxed">
            <p className="whitespace-pre-wrap">{post.content}</p>
          </div>
        </div>
      </article>

      <CTASection config={config} />
    </>
  );
}
