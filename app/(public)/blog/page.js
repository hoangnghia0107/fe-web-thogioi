import Image from 'next/image';
import Link from 'next/link';
import { publicApi, getImageUrl } from '@/lib/api';
import { formatDate, truncate } from '@/lib/utils';
import CTASection from '@/components/home/CTASection';
import { Calendar } from 'lucide-react';

export const metadata = {
  title: 'Blog - Tin Tức Xây Dựng & Kinh Nghiệm',
  description: 'Chia sẻ kinh nghiệm xây dựng, mẹo sơn nhà, cách chọn vật liệu, và các bài viết hữu ích về cải tạo nhà ở.',
};

async function getData() {
  try {
    const [res, config] = await Promise.all([
      publicApi.getBlogPosts(),
      publicApi.getConfig(),
    ]);
    return { posts: res?.data || [], config };
  } catch { return { posts: [], config: {} }; }
}

export default async function BlogPage() {
  const { posts, config } = await getData();

  return (
    <>
      <section className="bg-dark-800 pt-32 pb-16">
        <div className="container-custom text-center">
          <p className="text-primary-400 text-sm font-semibold uppercase tracking-widest mb-3">Blog</p>
          <h1 className="font-heading font-black text-4xl md:text-5xl text-white mb-4">Tin Tức & Kinh Nghiệm</h1>
          <p className="text-dark-300 max-w-2xl mx-auto">
            Chia sẻ kiến thức, kinh nghiệm xây dựng và các mẹo hữu ích cho không gian sống của bạn.
          </p>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          {posts.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-dark-400">Chưa có bài viết nào.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {posts.map((post) => (
                <article key={post.id} className="group card">
                  <Link href={`/blog/${post.slug}`}>
                    <div className="relative h-48 bg-gray-200 overflow-hidden">
                      {post.thumbnail ? (
                        <Image src={getImageUrl(post.thumbnail)} alt={post.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                      ) : (
                        <div className="absolute inset-0 bg-gradient-to-br from-primary-100 to-primary-50 flex items-center justify-center">
                          <span className="text-primary-400 text-4xl font-bold">TG</span>
                        </div>
                      )}
                    </div>
                    <div className="p-5">
                      <div className="flex items-center gap-1.5 text-dark-400 text-xs mb-3">
                        <Calendar size={12} />
                        {formatDate(post.createdAt)}
                      </div>
                      <h2 className="font-heading font-bold text-dark-800 group-hover:text-primary-600 transition-colors mb-2 line-clamp-2">
                        {post.title}
                      </h2>
                      {post.excerpt && (
                        <p className="text-dark-400 text-sm line-clamp-3">{post.excerpt}</p>
                      )}
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <CTASection config={config} />
    </>
  );
}
