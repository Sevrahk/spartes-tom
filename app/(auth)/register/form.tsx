'use client';

import { useRouter } from 'next/navigation';
import { type FormEvent, useState } from 'react';
import { toast } from 'sonner';
import Button from '@/components/ui/Button';
import { register } from '@/libs/firebase';

export default function FormRegister() {
    const router = useRouter();
    const [username, setUsername] = useState<string>('');
    const [email, setEmail] = useState<string>('');
    const [password, setPassword] = useState<string>('');

    const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        try {
            await register(email, username, password);
            router.push('/');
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
                    onChange={(e) => setUsername(e.target.value)}
                />
            </label>
            <label>
                Email
                <input
                    type="text"
                    placeholder="Email"
                    required
                    onChange={(e) => setEmail(e.target.value)}
                />
            </label>
            <label>
                Mot de passe
                <input
                    type="password"
                    placeholder="Mot de passe"
                    required
                    onChange={(e) => setPassword(e.target.value)}
                />
            </label>
            <Button title="S'inscrire" type="submit" />
        </form>
    );
}
