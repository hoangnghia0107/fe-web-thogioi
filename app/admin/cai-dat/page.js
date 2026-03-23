'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { adminApi } from '@/lib/api';
import toast from 'react-hot-toast';
import { Loader2, Save } from 'lucide-react';

const FIELDS = [
  { key: 'companyName', label: 'Tên công ty', placeholder: 'Công ty TNHH Xây Dựng ABC', required: true },
  { key: 'phone', label: 'Số điện thoại', placeholder: '0912 345 678', required: true },
  { key: 'email', label: 'Email', placeholder: 'contact@xaydung.vn' },
  { key: 'address', label: 'Địa chỉ', placeholder: '123 Đường ABC, TP.HCM' },
  { key: 'workingHours', label: 'Giờ làm việc', placeholder: 'Thứ 2 - Thứ 7: 7:00 - 18:00' },
  { key: 'facebook', label: 'Link Facebook', placeholder: 'https://facebook.com/yourpage' },
  { key: 'zalo', label: 'Số Zalo', placeholder: '0912345678' },
  { key: 'description', label: 'Mô tả công ty (SEO)', placeholder: 'Mô tả ngắn gọn về công ty...', type: 'textarea' },
  { key: 'heroTitle', label: 'Tiêu đề Hero (dùng \\n để xuống dòng)', placeholder: 'Kiến Tạo Không Gian\nNâng Tầm Cuộc Sống', type: 'textarea' },
  { key: 'heroSubtitle', label: 'Phụ đề Hero', placeholder: 'Đội ngũ thợ lành nghề...' },
  { key: 'yearsExperience', label: 'Số năm kinh nghiệm', placeholder: '10' },
  { key: 'projectsCompleted', label: 'Số công trình hoàn thành', placeholder: '500+' },
  { key: 'workersCount', label: 'Số thợ', placeholder: '50+' },
  { key: 'clientsSatisfied', label: 'Số khách hàng hài lòng', placeholder: '1000+' },
];

export default function AdminSettingsPage() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const { register, handleSubmit, reset } = useForm();

  useEffect(() => {
    adminApi.getConfig()
      .then(data => reset(data))
      .catch(() => toast.error('Lỗi tải cài đặt'))
      .finally(() => setLoading(false));
  }, [reset]);

  const onSubmit = async (values) => {
    setSaving(true);
    try {
      await adminApi.updateConfig(values);
      toast.success('Lưu cài đặt thành công!');
    } catch { toast.error('Lỗi khi lưu'); }
    finally { setSaving(false); }
  };

  if (loading) {
    return <div className="flex-1 flex items-center justify-center"><div className="animate-spin w-8 h-8 border-4 border-primary-600 border-t-transparent rounded-full" /></div>;
  }

  return (
    <div className="flex-1 p-6 lg:p-8">
      <div className="mb-8">
        <h1 className="font-heading font-bold text-2xl text-dark-800">Cài Đặt Website</h1>
        <p className="text-dark-400 text-sm mt-1">Thông tin cơ bản hiển thị trên website</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-4xl">
          {FIELDS.map((f) => (
            <div key={f.key} className={f.type === 'textarea' ? 'lg:col-span-2' : ''}>
              <label className="block text-sm font-medium text-dark-700 mb-1.5">
                {f.label} {f.required && <span className="text-primary-600">*</span>}
              </label>
              {f.type === 'textarea' ? (
                <textarea
                  {...register(f.key)}
                  placeholder={f.placeholder}
                  className="input-field resize-none"
                  rows={3}
                />
              ) : (
                <input
                  {...register(f.key)}
                  placeholder={f.placeholder}
                  className="input-field"
                />
              )}
            </div>
          ))}
        </div>

        <div className="mt-8">
          <button type="submit" disabled={saving} className="btn-primary px-8 py-3">
            {saving ? <><Loader2 size={16} className="animate-spin" /> Đang lưu...</> : <><Save size={16} /> Lưu cài đặt</>}
          </button>
        </div>
      </form>
    </div>
  );
}
