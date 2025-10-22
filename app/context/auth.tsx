'use client';

import { onAuthStateChanged } from 'firebase/auth';
import { createContext, useContext, useEffect, useState } from 'react';
import { auth } from '@/libs/firebase';

type User = {
    email: string | null;
    username: string | null;
    uid: string | null;
};

interface AuthContextType {
    currentUser: User | null;
}

export const AuthContext = createContext<AuthContextType>({
    currentUser: null,
});

export const useAuth = () => {
    return useContext(AuthContext);
};

export const AuthProvider = ({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) => {
    const [currentUser, setCurrentUser] = useState<User | null>(null);

    useEffect(() => {
        onAuthStateChanged(auth, (user) => {
            if (!user) {
                setCurrentUser(null);
                return;
            }

            setCurrentUser({
                email: user.email,
                username: user.displayName,
                uid: user.uid,
            });
        });
    }, []);

    return (
        <AuthContext.Provider value={{ currentUser }}>
            {children}
        </AuthContext.Provider>
    );
};
