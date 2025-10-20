import AuthNavigation from '@/components/AuthNavigation';
import styles from './index.module.css';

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
