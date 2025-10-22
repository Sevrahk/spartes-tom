'use client';

import { type FormEvent, useEffect, useState } from 'react';
import { toast } from 'sonner';
import { useAuth } from '@/app/context/auth';
import Button from '@/components/ui/Button';
import { updateProfile } from '@/libs/firebase';

export default function FormProfile() {
    const { currentUser } = useAuth();
    const [username, setUsername] = useState<string>(
        currentUser?.username || '',
    );

    useEffect(() => {
        if (currentUser?.username) {
            setUsername(currentUser.username);
        }
    }, [currentUser]);

    const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        try {
            await updateProfile(username);
        } catch (err) {
            toast.error(err instanceof Error ? err.message : 'Error');
        }
    };

    return (
        <form onSubmit={onSubmit}>
            <label>
                Username
                <input
                    type="text"
                    placeholder="Username"
                    required
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                />
            </label>
            <Button title="Modifier" type="submit" variant="primary" />
        </form>
    );
}
