'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { publicApi } from '@/lib/api';
import toast from 'react-hot-toast';
import { Send, Loader2 } from 'lucide-react';

export default function ContactForm({ services = [] }) {
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const res = await publicApi.submitContact(data);
      toast.success(res.message || 'Gửi thành công! Chúng tôi sẽ liên hệ sớm.');
      reset();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Có lỗi xảy ra, vui lòng thử lại.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-sm font-medium text-dark-700 mb-1.5">
            Họ và tên <span className="text-primary-600">*</span>
          </label>
          <input
            {...register('name', { required: 'Vui lòng nhập họ tên' })}
            className="input-field"
            placeholder="Nguyễn Văn A"
          />
          {errors.name && <p className="text-primary-600 text-xs mt-1">{errors.name.message}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-dark-700 mb-1.5">
            Số điện thoại <span className="text-primary-600">*</span>
          </label>
          <input
            {...register('phone', {
              required: 'Vui lòng nhập số điện thoại',
              pattern: { value: /^[0-9]{9,11}$/, message: 'Số điện thoại không hợp lệ' },
            })}
            className="input-field"
            placeholder="0912 345 678"
            type="tel"
          />
          {errors.phone && <p className="text-primary-600 text-xs mt-1">{errors.phone.message}</p>}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-dark-700 mb-1.5">Email</label>
        <input
          {...register('email', {
            pattern: { value: /^\S+@\S+\.\S+$/, message: 'Email không hợp lệ' },
          })}
          className="input-field"
          placeholder="example@email.com"
          type="email"
        />
        {errors.email && <p className="text-primary-600 text-xs mt-1">{errors.email.message}</p>}
      </div>

      {services.length > 0 && (
        <div>
          <label className="block text-sm font-medium text-dark-700 mb-1.5">Dịch vụ cần tư vấn</label>
          <select {...register('service')} className="input-field bg-white">
            <option value="">-- Chọn dịch vụ --</option>
            {services.map((s) => (
              <option key={s.id} value={s.slug}>{s.title}</option>
            ))}
          </select>
        </div>
      )}

      <div>
        <label className="block text-sm font-medium text-dark-700 mb-1.5">
          Nội dung yêu cầu <span className="text-primary-600">*</span>
        </label>
        <textarea
          {...register('message', { required: 'Vui lòng mô tả yêu cầu của bạn' })}
          className="input-field resize-none"
          rows={5}
          placeholder="Mô tả chi tiết công việc cần thực hiện, diện tích, địa chỉ, thời gian mong muốn..."
        />
        {errors.message && <p className="text-primary-600 text-xs mt-1">{errors.message.message}</p>}
      </div>

      <button
        type="submit"
        disabled={loading}
        className="btn-primary w-full justify-center py-4 text-base"
      >
        {loading ? (
          <><Loader2 size={18} className="animate-spin" /> Đang gửi...</>
        ) : (
          <><Send size={18} /> Gửi yêu cầu báo giá</>
        )}
      </button>

      <p className="text-center text-dark-400 text-xs">
        Chúng tôi sẽ liên hệ trong vòng 30 phút (giờ hành chính)
      </p>
    </form>
  );
}
