'use client';

import Link from 'next/link';
import { useAuth } from '@/app/context/auth';
import { logout } from '@/libs/firebase';
import styles from './index.module.css';

export default function Menu() {
    const { currentUser } = useAuth();

    return (
        <div className={styles.menu}>
            {currentUser ? (
                <>
                    <Link href="/profile">{currentUser.email}</Link>
                    <button type="button" onClick={() => logout()}>
                        Logout
                    </button>
                </>
            ) : (
                <>
                    <Link href="/login">Login</Link>
                    <Link href="/register">Register</Link>
                </>
            )}
        </div>
    );
}
