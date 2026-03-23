'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { adminApi } from '@/lib/api';
import DataTable from '@/components/admin/DataTable';
import FormModal from '@/components/admin/FormModal';
import toast from 'react-hot-toast';
import { Loader2 } from 'lucide-react';

export default function AdminWorkersPage() {
  const [workers, setWorkers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState({ open: false, data: null });
  const [saving, setSaving] = useState(false);
  const { register, handleSubmit, reset } = useForm();

  const load = async () => {
    try { setWorkers(await adminApi.getWorkers()); }
    catch { toast.error('Lỗi tải dữ liệu'); }
    finally { setLoading(false); }
  };

  useEffect(() => { load(); }, []);

  const openAdd = () => { reset({}); setModal({ open: true, data: null }); };
  const openEdit = (row) => {
    const skills = (() => { try { return JSON.parse(row.skills || '[]').join(', '); } catch { return ''; } })();
    reset({ name: row.name, specialty: row.specialty, experience: row.experience, phone: row.phone, bio: row.bio, skills, isAvailable: row.isAvailable, isActive: row.isActive });
    setModal({ open: true, data: row });
  };

  const onSubmit = async (values) => {
    setSaving(true);
    try {
      const fd = new FormData();
      const skillsArr = (values.skills || '').split(',').map(s => s.trim()).filter(Boolean);
      Object.entries(values).forEach(([k, v]) => {
        if (k === 'avatar' || k === 'skills') return;
        if (v !== undefined && v !== null) fd.append(k, v);
      });
      fd.append('skills', JSON.stringify(skillsArr));
      if (values.avatar?.[0]) fd.append('avatar', values.avatar[0]);

      if (modal.data) {
        await adminApi.updateWorker(modal.data.id, fd);
        toast.success('Cập nhật thành công');
      } else {
        await adminApi.createWorker(fd);
        toast.success('Thêm nhân công thành công');
      }
      setModal({ open: false, data: null });
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Có lỗi xảy ra');
    } finally { setSaving(false); }
  };

  const handleDelete = async (row) => {
    if (!confirm(`Xóa thợ "${row.name}"?`)) return;
    try {
      await adminApi.deleteWorker(row.id);
      toast.success('Đã xóa');
      load();
    } catch { toast.error('Lỗi khi xóa'); }
  };

  const columns = [
    { label: 'Tên thợ', key: 'name' },
    { label: 'Chuyên môn', key: 'specialty' },
    { label: 'Kinh nghiệm', key: 'experience', render: (r) => `${r.experience} năm` },
    { label: 'SĐT', key: 'phone', render: (r) => r.phone || '-' },
    { label: 'Tình trạng', key: 'isAvailable', render: (r) => (
      <span className={r.isAvailable ? 'badge-green' : 'badge-yellow'}>
        {r.isAvailable ? 'Rảnh' : 'Đang bận'}
      </span>
    )},
  ];

  return (
    <>
      <DataTable title="Quản Lý Nhân Công" data={workers} columns={columns} onAdd={openAdd} onEdit={openEdit} onDelete={handleDelete} loading={loading} searchPlaceholder="Tìm thợ..." />

      <FormModal isOpen={modal.open} onClose={() => setModal({ open: false, data: null })} title={modal.data ? 'Sửa Nhân Công' : 'Thêm Nhân Công'}>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-dark-700 mb-1">Họ tên *</label>
              <input {...register('name', { required: 'Bắt buộc' })} className="input-field" />
            </div>
            <div>
              <label className="block text-sm font-medium text-dark-700 mb-1">Chuyên môn *</label>
              <input {...register('specialty', { required: 'Bắt buộc' })} className="input-field" placeholder="Thợ sơn nước" />
            </div>
            <div>
              <label className="block text-sm font-medium text-dark-700 mb-1">Kinh nghiệm (năm)</label>
              <input {...register('experience')} type="number" className="input-field" defaultValue={1} />
            </div>
            <div>
              <label className="block text-sm font-medium text-dark-700 mb-1">Số điện thoại</label>
              <input {...register('phone')} className="input-field" type="tel" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-dark-700 mb-1">Giới thiệu</label>
            <textarea {...register('bio')} className="input-field resize-none" rows={3} />
          </div>
          <div>
            <label className="block text-sm font-medium text-dark-700 mb-1">Kỹ năng (phân cách bằng dấu phẩy)</label>
            <input {...register('skills')} className="input-field" placeholder="Sơn nội thất, Sơn ngoại thất, Bả mastic" />
          </div>
          <div className="flex items-center gap-6">
            <label className="flex items-center gap-2 cursor-pointer">
              <input {...register('isAvailable')} type="checkbox" className="w-4 h-4 accent-green-600" defaultChecked />
              <span className="text-sm text-dark-700">Đang rảnh (nhận việc)</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input {...register('isActive')} type="checkbox" className="w-4 h-4 accent-primary-600" defaultChecked />
              <span className="text-sm text-dark-700">Hiển thị website</span>
            </label>
          </div>
          <div>
            <label className="block text-sm font-medium text-dark-700 mb-1">Ảnh đại diện</label>
            <input {...register('avatar')} type="file" accept="image/*" className="input-field py-2" />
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
