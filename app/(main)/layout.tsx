import Header from '@/components/Header';
import { AuthProvider } from '../context/auth';
import { BookmarkProvider } from '../context/bookmark';

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <AuthProvider>
            <Header />
            <BookmarkProvider>
                <main>{children}</main>
            </BookmarkProvider>
        </AuthProvider>
    );
}
