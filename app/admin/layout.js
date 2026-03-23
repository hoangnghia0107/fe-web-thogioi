import AdminSidebar from '@/components/layout/AdminSidebar';

export const metadata = {
  title: {
    default: 'Admin CMS',
    template: '%s | Admin CMS',
  },
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }) {
  return (
    <div className="flex min-h-screen bg-gray-100">
      <AdminSidebar />
      <div className="flex-1 flex flex-col min-w-0">
        {children}
      </div>
    </div>
  );
}
