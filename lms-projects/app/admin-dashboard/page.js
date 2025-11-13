import { getServerSession } from 'next-auth';
import { redirect } from 'next/navigation';
import DashboardPage from "@/components/pages/dashboard-page";
import { NEXT_AUTH } from '@/pages/api/auth/[...nextauth]';

export default async function AdminDashboardPage() {
  const session = await getServerSession(NEXT_AUTH);

  if (!session || session.user?.role !== 'admin') {
    redirect('/login');
  }

  console.log(session.user); // Submission requirement

  return <DashboardPage />;
}
