import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { publicApi } from '@/lib/api';

async function getConfig() {
  try {
    return await publicApi.getConfig();
  } catch {
    return {};
  }
}

export default async function PublicLayout({ children }) {
  const config = await getConfig();

  return (
    <>
      <Header config={config} />
      <main>{children}</main>
      <Footer config={config} />
    </>
  );
}
