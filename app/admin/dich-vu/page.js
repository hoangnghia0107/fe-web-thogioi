'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { adminApi } from '@/lib/api';
import DataTable from '@/components/admin/DataTable';
import FormModal from '@/components/admin/FormModal';
import toast from 'react-hot-toast';
import { Loader2 } from 'lucide-react';

const iconOptions = ['paint-roller', 'hammer', 'shield', 'home', 'grid', 'building'];

export default function AdminServicesPage() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState({ open: false, data: null });
  const [saving, setSaving] = useState(false);
  const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm();

  const load = async () => {
    try {
      const data = await adminApi.getServices();
      setServices(data);
    } catch { toast.error('Lỗi tải dịch vụ'); }
    finally { setLoading(false); }
  };

  useEffect(() => { load(); }, []);

  const openAdd = () => { reset({}); setModal({ open: true, data: null }); };
  const openEdit = (row) => {
    reset({ title: row.title, description: row.description, content: row.content, icon: row.icon, price: row.price, order: row.order, isActive: row.isActive });
    setModal({ open: true, data: row });
  };

  const onSubmit = async (values) => {
    setSaving(true);
    try {
      const fd = new FormData();
      Object.entries(values).forEach(([k, v]) => { if (v !== undefined && v !== null) fd.append(k, v); });
      if (values.image?.[0]) fd.set('image', values.image[0]);
      else fd.delete('image');

      if (modal.data) {
        await adminApi.updateService(modal.data.id, fd);
        toast.success('Cập nhật thành công');
      } else {
        await adminApi.createService(fd);
        toast.success('Thêm dịch vụ thành công');
      }
      setModal({ open: false, data: null });
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Có lỗi xảy ra');
    } finally { setSaving(false); }
  };

  const handleDelete = async (row) => {
    if (!confirm(`Xóa dịch vụ "${row.title}"?`)) return;
    try {
      await adminApi.deleteService(row.id);
      toast.success('Đã xóa dịch vụ');
      load();
    } catch { toast.error('Lỗi khi xóa'); }
  };

  const columns = [
    { label: 'STT', render: (_, i) => i + 1, key: 'id' },
    { label: 'Tên dịch vụ', key: 'title' },
    { label: 'Giá', key: 'price', render: (row) => row.price || '-' },
    { label: 'Thứ tự', key: 'order' },
    { label: 'Trạng thái', key: 'isActive', render: (row) => (
      <span className={row.isActive ? 'badge-green' : 'badge text-gray-500 bg-gray-100'}>
        {row.isActive ? 'Hiển thị' : 'Ẩn'}
      </span>
    )},
  ];

  return (
    <>
      <DataTable
        title="Quản Lý Dịch Vụ"
        data={services}
        columns={columns}
        onAdd={openAdd}
        onEdit={openEdit}
        onDelete={handleDelete}
        loading={loading}
        searchPlaceholder="Tìm dịch vụ..."
      />

      <FormModal isOpen={modal.open} onClose={() => setModal({ open: false, data: null })} title={modal.data ? 'Sửa Dịch Vụ' : 'Thêm Dịch Vụ'}>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-dark-700 mb-1">Tên dịch vụ *</label>
            <input {...register('title', { required: 'Bắt buộc' })} className="input-field" placeholder="Sơn Nước" />
            {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-dark-700 mb-1">Mô tả ngắn *</label>
            <textarea {...register('description', { required: 'Bắt buộc' })} className="input-field resize-none" rows={2} placeholder="Mô tả ngắn về dịch vụ..." />
          </div>
          <div>
            <label className="block text-sm font-medium text-dark-700 mb-1">Nội dung chi tiết</label>
            <textarea {...register('content')} className="input-field resize-none" rows={4} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-dark-700 mb-1">Icon</label>
              <select {...register('icon')} className="input-field bg-white">
                {iconOptions.map(o => <option key={o} value={o}>{o}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-dark-700 mb-1">Giá</label>
              <input {...register('price')} className="input-field" placeholder="Từ 15.000đ/m²" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-dark-700 mb-1">Thứ tự</label>
              <input {...register('order')} type="number" className="input-field" defaultValue={0} />
            </div>
            <div className="flex items-center gap-2 mt-6">
              <input {...register('isActive')} type="checkbox" id="isActive" className="w-4 h-4 accent-primary-600" defaultChecked />
              <label htmlFor="isActive" className="text-sm text-dark-700">Hiển thị trên website</label>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-dark-700 mb-1">Ảnh đại diện</label>
            <input {...register('image')} type="file" accept="image/*" className="input-field py-2" />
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
