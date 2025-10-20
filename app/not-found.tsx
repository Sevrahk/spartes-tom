import Link from 'next/link';

export default function NotFound() {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen px-8 py-20">
            <div className="text-center">
                Page not found
                <br />
                <Link href="/" className="underline">
                    Home page
                </Link>
            </div>
        </div>
    );
}
