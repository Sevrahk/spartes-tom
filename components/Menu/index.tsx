'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/app/context/auth';
import { logout } from '@/libs/firebase';
import styles from './index.module.css';

export default function Menu() {
    const router = useRouter();
    const { currentUser } = useAuth();

    const logoutUser = () => {
        logout();
        router.push('/');
    };

    return (
        <div className={styles.menu}>
            {currentUser ? (
                <>
                    <Link href="/profile">{currentUser.email}</Link>
                    <button type="button" onClick={logoutUser}>
                        Déconnexion
                    </button>
                </>
            ) : (
                <>
                    <Link href="/login">Connexion</Link>
                    <Link href="/register">S'inscrire</Link>
                </>
            )}
        </div>
    );
}
