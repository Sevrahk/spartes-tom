import type { Metadata } from 'next';
import FormRegister from './form';

export const metadata: Metadata = {
    title: "S'inscrire",
};

export default function Register() {
    return (
        <>
            <h1>S'inscrire</h1>
            <FormRegister />
        </>
    );
}
