import type { Metadata } from 'next';
import { Suspense } from 'react';
import FormLogin from './form';

export const metadata: Metadata = {
    title: 'Connexion',
};

export default function Register() {
    return (
        <>
            <h1>Connexion</h1>
            <Suspense>
                <FormLogin />
            </Suspense>
        </>
    );
}
