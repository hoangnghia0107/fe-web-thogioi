'use client';

import { useState, useEffect } from 'react';
import { adminApi } from '@/lib/api';
import StatsCard from '@/components/admin/StatsCard';
import { Wrench, FolderOpen, Users, MessageSquare, Star, FileText, TrendingUp } from 'lucide-react';
import Link from 'next/link';
import { formatDate, STATUS_LABELS, STATUS_COLORS } from '@/lib/utils';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const [
          services, projects, workers,
          contactStats, testimonials, blogs, recentContacts,
        ] = await Promise.all([
          adminApi.getServices(),
          adminApi.getProjects(),
          adminApi.getWorkers(),
          adminApi.getContactStats(),
          adminApi.getTestimonials(),
          adminApi.getBlogPosts(),
          adminApi.getContacts({ limit: 5 }),
        ]);
        setStats({
          services: services.length,
          projects: projects.data?.length || 0,
          workers: workers.length,
          contacts: contactStats,
          testimonials: testimonials.length,
          blogs: blogs.data?.length || 0,
        });
        setContacts(recentContacts.data || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center min-h-screen">
        <div className="animate-spin w-10 h-10 border-4 border-primary-600 border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="flex-1 p-6 lg:p-8">
      <div className="mb-8">
        <h1 className="font-heading font-bold text-2xl text-dark-800">Dashboard</h1>
        <p className="text-dark-400 text-sm mt-1">Tổng quan nội dung website</p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-8">
        <StatsCard title="Dịch vụ" value={stats?.services || 0} icon={Wrench} color="bg-primary-50 text-primary-600" />
        <StatsCard title="Dự án" value={stats?.projects || 0} icon={FolderOpen} color="bg-blue-50 text-blue-600" />
        <StatsCard title="Nhân công" value={stats?.workers || 0} icon={Users} color="bg-green-50 text-green-600" />
        <StatsCard title="Liên hệ mới" value={stats?.contacts?.new || 0} icon={MessageSquare} color="bg-red-50 text-red-600" trend={`${stats?.contacts?.total || 0} tổng cộng`} />
        <StatsCard title="Đánh giá" value={stats?.testimonials || 0} icon={Star} color="bg-yellow-50 text-yellow-600" />
        <StatsCard title="Bài viết" value={stats?.blogs || 0} icon={FileText} color="bg-purple-50 text-purple-600" />
        <StatsCard title="Đang xử lý" value={stats?.contacts?.processing || 0} icon={TrendingUp} color="bg-orange-50 text-orange-600" />
        <StatsCard title="Hoàn tất" value={stats?.contacts?.done || 0} icon={TrendingUp} color="bg-teal-50 text-teal-600" />
      </div>

      {/* Recent contacts */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <h2 className="font-heading font-bold text-dark-800">Liên Hệ Gần Đây</h2>
          <Link href="/admin/lien-he" className="text-primary-600 text-sm font-medium hover:underline">
            Xem tất cả →
          </Link>
        </div>
        {contacts.length === 0 ? (
          <p className="text-center text-dark-400 py-10 text-sm">Chưa có liên hệ nào.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="text-left p-4 text-dark-400 font-medium">Khách hàng</th>
                  <th className="text-left p-4 text-dark-400 font-medium">Điện thoại</th>
                  <th className="text-left p-4 text-dark-400 font-medium">Dịch vụ</th>
                  <th className="text-left p-4 text-dark-400 font-medium">Trạng thái</th>
                  <th className="text-left p-4 text-dark-400 font-medium">Ngày</th>
                </tr>
              </thead>
              <tbody>
                {contacts.map((c) => (
                  <tr key={c.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                    <td className="p-4 font-medium text-dark-800">{c.name}</td>
                    <td className="p-4 text-dark-500">{c.phone}</td>
                    <td className="p-4 text-dark-500">{c.service || '-'}</td>
                    <td className="p-4">
                      <span className={STATUS_COLORS[c.status]}>{STATUS_LABELS[c.status]}</span>
                    </td>
                    <td className="p-4 text-dark-400">{formatDate(c.createdAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Quick links */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
        {[
          { label: '+ Thêm dịch vụ', href: '/admin/dich-vu' },
          { label: '+ Thêm dự án', href: '/admin/du-an' },
          { label: '+ Thêm thợ', href: '/admin/nhan-cong' },
          { label: '+ Viết bài', href: '/admin/blog' },
        ].map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className="bg-white border border-gray-200 rounded-xl p-4 text-center text-sm font-medium text-dark-700 hover:border-primary-300 hover:text-primary-600 transition-colors"
          >
            {l.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
