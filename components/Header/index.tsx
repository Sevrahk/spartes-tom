import Link from 'next/link';
import Menu from '@/components/Menu';
import styles from './index.module.css';

export default function Header() {
    return (
        <header className={styles.header}>
            <nav>
                <Link href="/">
                    <strong>Metro App</strong>
                </Link>
                <Menu />
            </nav>
        </header>
    );
}
