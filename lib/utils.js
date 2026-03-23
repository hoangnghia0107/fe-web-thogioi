import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export function formatDate(dateStr) {
  if (!dateStr) return '';
  return new Date(dateStr).toLocaleDateString('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
}

export function truncate(str, length = 100) {
  if (!str) return '';
  return str.length > length ? str.substring(0, length) + '...' : str;
}

export const STATUS_LABELS = {
  ONGOING: 'Đang thi công',
  COMPLETED: 'Hoàn thành',
  UPCOMING: 'Sắp triển khai',
  NEW: 'Mới',
  PROCESSING: 'Đang xử lý',
  DONE: 'Hoàn tất',
};

export const STATUS_COLORS = {
  ONGOING: 'badge-yellow',
  COMPLETED: 'badge-green',
  UPCOMING: 'bg-blue-100 text-blue-700 badge',
  NEW: 'badge-red',
  PROCESSING: 'badge-yellow',
  DONE: 'badge-green',
};
