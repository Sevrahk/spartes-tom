'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

type loginLink = {
    title: string;
    link: string;
    href: string;
};

export default function AuthNavigation() {
    const pathname = usePathname().split('/').pop() as string;

    const links: Record<string, loginLink> = {
        login: {
            title: 'Pas encore de compte ?',
            link: 'Inscrivez-vous',
            href: '/register',
        },
        other: {
            title: 'Déjà un compte ?',
            link: 'Connectez-vous',
            href: '/login',
        },
    };
    const { title, link, href } = links[pathname] ?? links.other;

    return (
        <span className="text-sm text-center">
            {title}
            <br />
            <Link href={href} className="underline">
                {link}
            </Link>
        </span>
    );
}
