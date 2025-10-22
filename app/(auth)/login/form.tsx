'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { type FormEvent, useState } from 'react';
import { toast } from 'sonner';
import Button from '@/components/ui/Button';
import { login } from '@/libs/firebase';

export default function FormLogin() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const [email, setEmail] = useState<string>('');
    const [password, setPassword] = useState<string>('');

    const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        try {
            await login(email, password);

            const redirect = searchParams.get('redirect');

            router.push(redirect ? redirect : '/');
        } catch (err) {
            console.error(err);
            toast.error('Informations de connexion invalides');
        }
    };

    return (
        <form onSubmit={onSubmit}>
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
            <Button title="Connexion" type="submit" />
        </form>
    );
}
