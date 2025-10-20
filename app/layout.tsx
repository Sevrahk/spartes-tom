import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from 'sonner';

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
        <html lang="fr">
            <body>
                {children}
                <Toaster richColors={true} position="bottom-center" />
            </body>
        </html>
    );
}
