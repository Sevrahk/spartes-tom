import type { Metadata } from 'next';
import Header from '@/components/Header';
import { AuthProvider } from '../context/auth';

export const metadata: Metadata = {
    title: {
        default: 'Metro App',
        template: '%s | Metro App',
    },
};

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
