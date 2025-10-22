'use client';

import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import Button from '@/components/ui/Button';
import { deleteUser } from '@/libs/firebase';

export default function DeleteAccount() {
    const router = useRouter();

    const deleteUsr = async () => {
        try {
            await deleteUser();
            router.push('/');
        } catch (err) {
            toast.error(err instanceof Error ? err.message : 'Error');
        }
    };

    return (
        <Button
            title="Supprimer mon compte"
            onClick={deleteUsr}
            variant="danger"
        />
    );
}
