import type { Metadata } from 'next';
import DeleteAccount from '@/components/DeleteAccount';
import FormProfile from './form';

export const metadata: Metadata = {
    title: 'Mon profil',
};

export default function Register() {
    return (
        <div className="max-w-xl mb-8 mx-auto flex flex-col gap-8">
            <h1>Mon Profile</h1>
            <div className="mb-8">
                <FormProfile />
            </div>
            <div>
                <DeleteAccount />
            </div>
        </div>
    );
}
