import connectToDatabase from '@/utils/mongodb';
import User from '@/models/User';
import './globals.css';
import Providers from '@/components/providers';
import { Toaster } from 'react-hot-toast';

export default async function RootLayout({ children }) {
  await connectToDatabase();

  console.log('✅ User model loaded successfully:', !!User);

  return (
    <html lang="en">
      <body>
        <Providers>
          {children}
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: { background: '#363636', color: '#fff' },
              success: {
                duration: 3000,
                iconTheme: { primary: '#4ade80', secondary: '#fff' },
              },
              error: {
                duration: 4000,
                iconTheme: { primary: '#ef4444', secondary: '#fff' },
              },
            }}
          />
        </Providers>
      </body>
    </html>
  );
}
