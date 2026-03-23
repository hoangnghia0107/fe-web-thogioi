'use client';

import { useState, useEffect } from 'react';
import { adminApi } from '@/lib/api';
import DataTable from '@/components/admin/DataTable';
import FormModal from '@/components/admin/FormModal';
import toast from 'react-hot-toast';
import { formatDate, STATUS_LABELS, STATUS_COLORS } from '@/lib/utils';

export default function AdminContactsPage() {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [detail, setDetail] = useState(null);

  const load = async () => {
    try { const res = await adminApi.getContacts(); setContacts(res.data || []); }
    catch { toast.error('Lỗi tải dữ liệu'); }
    finally { setLoading(false); }
  };

  useEffect(() => { load(); }, []);

  const handleStatus = async (id, status) => {
    try {
      await adminApi.updateContact(id, { status });
      toast.success('Cập nhật trạng thái');
      load();
      if (detail?.id === id) setDetail(prev => ({ ...prev, status }));
    } catch { toast.error('Lỗi'); }
  };

  const handleDelete = async (row) => {
    if (!confirm('Xóa liên hệ này?')) return;
    try {
      await adminApi.deleteContact(row.id);
      toast.success('Đã xóa');
      load();
    } catch { toast.error('Lỗi khi xóa'); }
  };

  const columns = [
    { label: 'Khách hàng', key: 'name' },
    { label: 'SĐT', key: 'phone' },
    { label: 'Dịch vụ', key: 'service', render: (r) => r.service || '-' },
    { label: 'Trạng thái', key: 'status', render: (r) => (
      <select
        value={r.status}
        onChange={(e) => handleStatus(r.id, e.target.value)}
        onClick={(e) => e.stopPropagation()}
        className={`text-xs font-semibold px-2 py-1 rounded-lg border-0 cursor-pointer focus:ring-1 focus:ring-primary-500 ${
          r.status === 'NEW' ? 'bg-red-100 text-red-700' : r.status === 'PROCESSING' ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700'
        }`}
      >
        <option value="NEW">Mới</option>
        <option value="PROCESSING">Đang xử lý</option>
        <option value="DONE">Hoàn tất</option>
      </select>
    )},
    { label: 'Ngày', key: 'createdAt', render: (r) => formatDate(r.createdAt) },
  ];

  return (
    <>
      <DataTable
        title="Quản Lý Liên Hệ"
        data={contacts}
        columns={columns}
        onEdit={(row) => setDetail(row)}
        onDelete={handleDelete}
        loading={loading}
        searchPlaceholder="Tìm khách hàng..."
      />

      <FormModal isOpen={!!detail} onClose={() => setDetail(null)} title="Chi Tiết Liên Hệ">
        {detail && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-50 rounded-xl p-4">
                <p className="text-xs text-dark-400 mb-1">Tên khách hàng</p>
                <p className="font-semibold text-dark-800">{detail.name}</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-4">
                <p className="text-xs text-dark-400 mb-1">Số điện thoại</p>
                <a href={`tel:${detail.phone}`} className="font-semibold text-primary-600 hover:underline">{detail.phone}</a>
              </div>
              {detail.email && (
                <div className="bg-gray-50 rounded-xl p-4">
                  <p className="text-xs text-dark-400 mb-1">Email</p>
                  <a href={`mailto:${detail.email}`} className="font-semibold text-primary-600 hover:underline">{detail.email}</a>
                </div>
              )}
              <div className="bg-gray-50 rounded-xl p-4">
                <p className="text-xs text-dark-400 mb-1">Dịch vụ</p>
                <p className="font-semibold text-dark-800">{detail.service || 'Chưa chọn'}</p>
              </div>
            </div>
            <div className="bg-gray-50 rounded-xl p-4">
              <p className="text-xs text-dark-400 mb-2">Nội dung yêu cầu</p>
              <p className="text-dark-700 whitespace-pre-wrap">{detail.message}</p>
            </div>
            <div className="flex gap-2">
              <p className="text-sm text-dark-500 mr-auto">Ngày gửi: {formatDate(detail.createdAt)}</p>
              {['NEW', 'PROCESSING', 'DONE'].map(s => (
                <button
                  key={s}
                  onClick={() => handleStatus(detail.id, s)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${detail.status === s ? STATUS_COLORS[s] : 'bg-gray-100 text-dark-500 hover:bg-gray-200'}`}
                >
                  {STATUS_LABELS[s]}
                </button>
              ))}
            </div>
          </div>
        )}
      </FormModal>
    </>
  );
}
