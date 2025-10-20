import type { Metadata } from 'next';
import styles from './index.module.css';
import AuthNavigation from './navigation';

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
        <div className={styles.loginContainer}>
            {children}
            <AuthNavigation />
        </div>
    );
}
