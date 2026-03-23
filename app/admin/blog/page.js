'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { adminApi } from '@/lib/api';
import DataTable from '@/components/admin/DataTable';
import FormModal from '@/components/admin/FormModal';
import toast from 'react-hot-toast';
import { Loader2 } from 'lucide-react';
import { formatDate } from '@/lib/utils';

export default function AdminBlogPage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState({ open: false, data: null });
  const [saving, setSaving] = useState(false);
  const { register, handleSubmit, reset } = useForm();

  const load = async () => {
    try { const res = await adminApi.getBlogPosts(); setPosts(res.data || []); }
    catch { toast.error('Lỗi tải bài viết'); }
    finally { setLoading(false); }
  };

  useEffect(() => { load(); }, []);

  const openAdd = () => { reset({}); setModal({ open: true, data: null }); };
  const openEdit = (row) => {
    reset({ title: row.title, excerpt: row.excerpt, content: row.content, isPublished: row.isPublished });
    setModal({ open: true, data: row });
  };

  const onSubmit = async (values) => {
    setSaving(true);
    try {
      const fd = new FormData();
      Object.entries(values).forEach(([k, v]) => { if (k !== 'thumbnail' && v !== undefined && v !== null) fd.append(k, v); });
      if (values.thumbnail?.[0]) fd.append('thumbnail', values.thumbnail[0]);

      if (modal.data) {
        await adminApi.updateBlogPost(modal.data.id, fd);
        toast.success('Cập nhật thành công');
      } else {
        await adminApi.createBlogPost(fd);
        toast.success('Tạo bài viết thành công');
      }
      setModal({ open: false, data: null });
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Có lỗi xảy ra');
    } finally { setSaving(false); }
  };

  const handleDelete = async (row) => {
    if (!confirm(`Xóa bài viết "${row.title}"?`)) return;
    try { await adminApi.deleteBlogPost(row.id); toast.success('Đã xóa'); load(); }
    catch { toast.error('Lỗi khi xóa'); }
  };

  const columns = [
    { label: 'Tiêu đề', key: 'title', render: (r) => <span className="line-clamp-1 max-w-xs">{r.title}</span> },
    { label: 'Trạng thái', key: 'isPublished', render: (r) => <span className={r.isPublished ? 'badge-green' : 'bg-gray-100 text-gray-500 badge'}>{r.isPublished ? 'Đã xuất bản' : 'Nháp'}</span> },
    { label: 'Ngày tạo', key: 'createdAt', render: (r) => formatDate(r.createdAt) },
  ];

  return (
    <>
      <DataTable title="Quản Lý Blog" data={posts} columns={columns} onAdd={openAdd} onEdit={openEdit} onDelete={handleDelete} loading={loading} searchPlaceholder="Tìm bài viết..." />

      <FormModal isOpen={modal.open} onClose={() => setModal({ open: false, data: null })} title={modal.data ? 'Sửa Bài Viết' : 'Viết Bài Mới'} size="lg">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-dark-700 mb-1">Tiêu đề *</label>
            <input {...register('title', { required: 'Bắt buộc' })} className="input-field" />
          </div>
          <div>
            <label className="block text-sm font-medium text-dark-700 mb-1">Mô tả ngắn (excerpt)</label>
            <textarea {...register('excerpt')} className="input-field resize-none" rows={2} />
          </div>
          <div>
            <label className="block text-sm font-medium text-dark-700 mb-1">Nội dung bài viết</label>
            <textarea {...register('content')} className="input-field resize-none" rows={10} placeholder="Viết nội dung bài viết tại đây..." />
          </div>
          <div>
            <label className="block text-sm font-medium text-dark-700 mb-1">Ảnh thumbnail</label>
            <input {...register('thumbnail')} type="file" accept="image/*" className="input-field py-2" />
          </div>
          <label className="flex items-center gap-2 cursor-pointer">
            <input {...register('isPublished')} type="checkbox" className="w-4 h-4 accent-primary-600" />
            <span className="text-sm text-dark-700">Xuất bản ngay (hiển thị trên website)</span>
          </label>
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={() => setModal({ open: false, data: null })} className="btn-outline flex-1 justify-center">Hủy</button>
            <button type="submit" disabled={saving} className="btn-primary flex-1 justify-center">
              {saving ? <><Loader2 size={16} className="animate-spin" /> Đang lưu...</> : (modal.data ? 'Cập nhật' : 'Đăng bài')}
            </button>
          </div>
        </form>
      </FormModal>
    </>
  );
}
