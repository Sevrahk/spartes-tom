import Header from '@/components/Header';
import { AuthProvider } from '../context/auth';

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <AuthProvider>
            <Header />
            <main>{children}</main>
        </AuthProvider>
    );
}
