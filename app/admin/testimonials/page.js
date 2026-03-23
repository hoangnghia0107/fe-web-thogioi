'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { adminApi } from '@/lib/api';
import DataTable from '@/components/admin/DataTable';
import FormModal from '@/components/admin/FormModal';
import toast from 'react-hot-toast';
import { Loader2, Star } from 'lucide-react';

export default function AdminTestimonialsPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState({ open: false, data: null });
  const [saving, setSaving] = useState(false);
  const { register, handleSubmit, reset } = useForm();

  const load = async () => {
    try { setItems(await adminApi.getTestimonials()); }
    catch { toast.error('Lỗi tải dữ liệu'); }
    finally { setLoading(false); }
  };

  useEffect(() => { load(); }, []);

  const openAdd = () => { reset({}); setModal({ open: true, data: null }); };
  const openEdit = (row) => {
    reset({ name: row.name, company: row.company, content: row.content, rating: row.rating, isActive: row.isActive });
    setModal({ open: true, data: row });
  };

  const onSubmit = async (values) => {
    setSaving(true);
    try {
      const fd = new FormData();
      Object.entries(values).forEach(([k, v]) => { if (k !== 'avatar' && v !== undefined && v !== null) fd.append(k, v); });
      if (values.avatar?.[0]) fd.append('avatar', values.avatar[0]);

      if (modal.data) {
        await adminApi.updateTestimonial(modal.data.id, fd);
        toast.success('Cập nhật thành công');
      } else {
        await adminApi.createTestimonial(fd);
        toast.success('Thêm đánh giá thành công');
      }
      setModal({ open: false, data: null });
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Có lỗi xảy ra');
    } finally { setSaving(false); }
  };

  const handleDelete = async (row) => {
    if (!confirm('Xóa đánh giá này?')) return;
    try { await adminApi.deleteTestimonial(row.id); toast.success('Đã xóa'); load(); }
    catch { toast.error('Lỗi khi xóa'); }
  };

  const columns = [
    { label: 'Khách hàng', key: 'name' },
    { label: 'Công ty', key: 'company', render: (r) => r.company || '-' },
    { label: 'Đánh giá', key: 'rating', render: (r) => (
      <div className="flex gap-0.5">{Array.from({length: r.rating}).map((_, i) => <Star key={i} size={12} className="fill-yellow-400 text-yellow-400" />)}</div>
    )},
    { label: 'Nội dung', key: 'content', render: (r) => <span className="line-clamp-1 max-w-xs">{r.content}</span> },
    { label: 'Hiển thị', key: 'isActive', render: (r) => <span className={r.isActive ? 'badge-green' : 'bg-gray-100 text-gray-500 badge'} >{r.isActive ? 'Có' : 'Ẩn'}</span> },
  ];

  return (
    <>
      <DataTable title="Đánh Giá Khách Hàng" data={items} columns={columns} onAdd={openAdd} onEdit={openEdit} onDelete={handleDelete} loading={loading} searchPlaceholder="Tìm đánh giá..." />

      <FormModal isOpen={modal.open} onClose={() => setModal({ open: false, data: null })} title={modal.data ? 'Sửa Đánh Giá' : 'Thêm Đánh Giá'} size="sm">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-dark-700 mb-1">Tên khách hàng *</label>
            <input {...register('name', { required: 'Bắt buộc' })} className="input-field" />
          </div>
          <div>
            <label className="block text-sm font-medium text-dark-700 mb-1">Công ty / Chức danh</label>
            <input {...register('company')} className="input-field" />
          </div>
          <div>
            <label className="block text-sm font-medium text-dark-700 mb-1">Nội dung đánh giá *</label>
            <textarea {...register('content', { required: 'Bắt buộc' })} className="input-field resize-none" rows={3} />
          </div>
          <div>
            <label className="block text-sm font-medium text-dark-700 mb-1">Số sao (1-5)</label>
            <input {...register('rating')} type="number" min={1} max={5} defaultValue={5} className="input-field" />
          </div>
          <div>
            <label className="block text-sm font-medium text-dark-700 mb-1">Ảnh đại diện</label>
            <input {...register('avatar')} type="file" accept="image/*" className="input-field py-2" />
          </div>
          <label className="flex items-center gap-2 cursor-pointer">
            <input {...register('isActive')} type="checkbox" className="w-4 h-4 accent-primary-600" defaultChecked />
            <span className="text-sm text-dark-700">Hiển thị trên website</span>
          </label>
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={() => setModal({ open: false, data: null })} className="btn-outline flex-1 justify-center">Hủy</button>
            <button type="submit" disabled={saving} className="btn-primary flex-1 justify-center">
              {saving ? <><Loader2 size={16} className="animate-spin" /> Lưu...</> : (modal.data ? 'Cập nhật' : 'Thêm')}
            </button>
          </div>
        </form>
      </FormModal>
    </>
  );
}
