'use client';

import { onAuthStateChanged, type User } from 'firebase/auth';
import { usePathname, useRouter } from 'next/navigation';
import { type ReactNode, useEffect, useState } from 'react';
import { auth } from '@/libs/firebase';

interface Props {
    children: ReactNode;
}

export default function AuthGuard({ children }: Props) {
    const [user, setUser] = useState<User | null | undefined>(undefined);
    const router = useRouter();
    const pathname = usePathname();

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
            if (!firebaseUser) {
                router.replace(
                    `/login?redirect=${encodeURIComponent(pathname)}`,
                );
            } else {
                setUser(firebaseUser);
            }
        });

        return () => unsubscribe();
    }, [router, pathname]);

    if (user === undefined) {
        return <p>Chargement...</p>;
    }

    if (user === null) {
        return;
    }

    return <>{children}</>;
}
