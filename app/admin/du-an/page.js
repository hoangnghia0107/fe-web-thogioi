'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { adminApi } from '@/lib/api';
import DataTable from '@/components/admin/DataTable';
import FormModal from '@/components/admin/FormModal';
import toast from 'react-hot-toast';
import { Loader2 } from 'lucide-react';
import { STATUS_LABELS, STATUS_COLORS, formatDate } from '@/lib/utils';

export default function AdminProjectsPage() {
  const [projects, setProjects] = useState([]);
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState({ open: false, data: null });
  const [saving, setSaving] = useState(false);
  const { register, handleSubmit, reset } = useForm();

  const load = async () => {
    try {
      const [res, svc] = await Promise.all([adminApi.getProjects(), adminApi.getServices()]);
      setProjects(res.data || []);
      setServices(svc);
    } catch { toast.error('Lỗi tải dữ liệu'); }
    finally { setLoading(false); }
  };

  useEffect(() => { load(); }, []);

  const openAdd = () => { reset({}); setModal({ open: true, data: null }); };
  const openEdit = (row) => {
    reset({ title: row.title, description: row.description, content: row.content, client: row.client, location: row.location, area: row.area, duration: row.duration, status: row.status, serviceId: row.serviceId, isActive: row.isActive });
    setModal({ open: true, data: row });
  };

  const onSubmit = async (values) => {
    setSaving(true);
    try {
      const fd = new FormData();
      Object.entries(values).forEach(([k, v]) => { if (v !== undefined && v !== null && k !== 'images') fd.append(k, v); });
      if (values.images) Array.from(values.images).forEach(f => fd.append('images', f));

      if (modal.data) {
        await adminApi.updateProject(modal.data.id, fd);
        toast.success('Cập nhật thành công');
      } else {
        await adminApi.createProject(fd);
        toast.success('Thêm dự án thành công');
      }
      setModal({ open: false, data: null });
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Có lỗi xảy ra');
    } finally { setSaving(false); }
  };

  const handleDelete = async (row) => {
    if (!confirm(`Xóa dự án "${row.title}"?`)) return;
    try {
      await adminApi.deleteProject(row.id);
      toast.success('Đã xóa dự án');
      load();
    } catch { toast.error('Lỗi khi xóa'); }
  };

  const columns = [
    { label: 'Tên dự án', key: 'title' },
    { label: 'Địa điểm', key: 'location', render: (r) => r.location || '-' },
    { label: 'Diện tích', key: 'area', render: (r) => r.area ? `${r.area} m²` : '-' },
    { label: 'Trạng thái', key: 'status', render: (r) => <span className={STATUS_COLORS[r.status]}>{STATUS_LABELS[r.status]}</span> },
    { label: 'Ngày tạo', key: 'createdAt', render: (r) => formatDate(r.createdAt) },
  ];

  return (
    <>
      <DataTable title="Quản Lý Dự Án" data={projects} columns={columns} onAdd={openAdd} onEdit={openEdit} onDelete={handleDelete} loading={loading} searchPlaceholder="Tìm dự án..." />

      <FormModal isOpen={modal.open} onClose={() => setModal({ open: false, data: null })} title={modal.data ? 'Sửa Dự Án' : 'Thêm Dự Án'} size="lg">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-dark-700 mb-1">Tên dự án *</label>
            <input {...register('title', { required: 'Bắt buộc' })} className="input-field" />
          </div>
          <div>
            <label className="block text-sm font-medium text-dark-700 mb-1">Mô tả *</label>
            <textarea {...register('description', { required: 'Bắt buộc' })} className="input-field resize-none" rows={2} />
          </div>
          <div>
            <label className="block text-sm font-medium text-dark-700 mb-1">Nội dung chi tiết</label>
            <textarea {...register('content')} className="input-field resize-none" rows={4} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-dark-700 mb-1">Chủ đầu tư</label>
              <input {...register('client')} className="input-field" />
            </div>
            <div>
              <label className="block text-sm font-medium text-dark-700 mb-1">Địa điểm</label>
              <input {...register('location')} className="input-field" />
            </div>
            <div>
              <label className="block text-sm font-medium text-dark-700 mb-1">Diện tích (m²)</label>
              <input {...register('area')} type="number" step="0.1" className="input-field" />
            </div>
            <div>
              <label className="block text-sm font-medium text-dark-700 mb-1">Thời gian thi công</label>
              <input {...register('duration')} className="input-field" placeholder="30 ngày" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-dark-700 mb-1">Trạng thái</label>
              <select {...register('status')} className="input-field bg-white">
                <option value="COMPLETED">Hoàn thành</option>
                <option value="ONGOING">Đang thi công</option>
                <option value="UPCOMING">Sắp triển khai</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-dark-700 mb-1">Dịch vụ</label>
              <select {...register('serviceId')} className="input-field bg-white">
                <option value="">-- Chọn dịch vụ --</option>
                {services.map(s => <option key={s.id} value={s.id}>{s.title}</option>)}
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-dark-700 mb-1">Ảnh (tối đa 10 ảnh)</label>
            <input {...register('images')} type="file" accept="image/*" multiple className="input-field py-2" />
          </div>
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={() => setModal({ open: false, data: null })} className="btn-outline flex-1 justify-center">Hủy</button>
            <button type="submit" disabled={saving} className="btn-primary flex-1 justify-center">
              {saving ? <><Loader2 size={16} className="animate-spin" /> Đang lưu...</> : (modal.data ? 'Cập nhật' : 'Thêm mới')}
            </button>
          </div>
        </form>
      </FormModal>
    </>
  );
}
