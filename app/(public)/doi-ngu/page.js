import Image from 'next/image';
import { CheckCircle2, Star } from 'lucide-react';
import { publicApi, getImageUrl } from '@/lib/api';
import CTASection from '@/components/home/CTASection';

export const metadata = {
  title: 'Đội Ngũ Nhân Công - Thợ Lành Nghề Chuyên Nghiệp',
  description: 'Đội ngũ thợ sơn nước, thợ hồ, thợ ốp lát gạch lành nghề với kinh nghiệm 5-15 năm. Sẵn sàng nhận dự án mọi quy mô.',
};

async function getData() {
  try {
    const [workers, config] = await Promise.all([
      publicApi.getWorkers({ available: undefined }),
      publicApi.getConfig(),
    ]);
    return { workers, config };
  } catch { return { workers: [], config: {} }; }
}

export default async function WorkersPage() {
  const { workers, config } = await getData();
  const availableWorkers = workers.filter(w => w.isAvailable);
  const busyWorkers = workers.filter(w => !w.isAvailable);

  return (
    <>
      <section className="bg-dark-800 pt-32 pb-16">
        <div className="container-custom text-center">
          <p className="text-primary-400 text-sm font-semibold uppercase tracking-widest mb-3">Đội ngũ</p>
          <h1 className="font-heading font-black text-4xl md:text-5xl text-white mb-4">
            Đội Ngũ Thợ Lành Nghề
          </h1>
          <p className="text-dark-300 max-w-2xl mx-auto">
            Tất cả thợ đều được tuyển chọn kỹ càng, đào tạo chuyên nghiệp và có kinh nghiệm thực tế nhiều năm.
          </p>
        </div>
      </section>

      {availableWorkers.length > 0 && (
        <section className="py-16 bg-white">
          <div className="container-custom">
            <div className="flex items-center gap-3 mb-8">
              <h2 className="section-title">Đang Nhận Việc</h2>
              <span className="badge-green text-sm">{availableWorkers.length} thợ sẵn sàng</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {availableWorkers.map((worker) => {
                const skills = (() => { try { return JSON.parse(worker.skills || '[]'); } catch { return []; } })();
                return (
                  <article key={worker.id} className="card border border-gray-100 p-6">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="relative w-16 h-16 rounded-full overflow-hidden bg-primary-100 flex-shrink-0">
                        {worker.avatar ? (
                          <Image src={getImageUrl(worker.avatar)} alt={worker.name} fill className="object-cover" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <span className="font-heading font-black text-primary-600 text-xl">
                              {worker.name.charAt(0)}
                            </span>
                          </div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-heading font-bold text-dark-800">{worker.name}</h3>
                        <p className="text-primary-600 text-sm font-medium">{worker.specialty}</p>
                        <div className="flex items-center gap-1 mt-1">
                          <Star size={12} className="fill-yellow-400 text-yellow-400" />
                          <span className="text-xs text-dark-400">{worker.experience} năm kinh nghiệm</span>
                        </div>
                      </div>
                      <span className="badge-green flex-shrink-0">Rảnh</span>
                    </div>
                    {worker.bio && <p className="text-dark-400 text-sm mb-4 line-clamp-3">{worker.bio}</p>}
                    {skills.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {skills.slice(0, 3).map((skill) => (
                          <span key={skill} className="flex items-center gap-1 text-xs text-dark-500 bg-gray-50 px-2.5 py-1 rounded-full border border-gray-200">
                            <CheckCircle2 size={10} className="text-primary-600" /> {skill}
                          </span>
                        ))}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {busyWorkers.length > 0 && (
        <section className="py-12 bg-gray-50">
          <div className="container-custom">
            <h2 className="text-xl font-heading font-bold text-dark-800 mb-6 flex items-center gap-3">
              Đang Thi Công
              <span className="badge-yellow">{busyWorkers.length} đang bận</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {busyWorkers.map((worker) => (
                <div key={worker.id} className="bg-white rounded-xl p-4 border border-gray-100 flex items-center gap-3 opacity-75">
                  <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0">
                    <span className="font-bold text-dark-500">{worker.name.charAt(0)}</span>
                  </div>
                  <div>
                    <p className="font-semibold text-dark-700 text-sm">{worker.name}</p>
                    <p className="text-dark-400 text-xs">{worker.specialty}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <CTASection config={config} />
    </>
  );
}
