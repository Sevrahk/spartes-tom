'use client';

import Button from '@/components/ui/Button';
import './globals.css';

export default function GlobalError() {
    return (
        <html lang="en">
            <body>
                <div className="flex flex-col items-center justify-center min-h-screen px-8 py-20">
                    <span className="text-xl font-bold text-red-500">
                        Server error
                    </span>
                    <Button
                        title="Refresh"
                        onClick={() => window.location.reload()}
                    />
                </div>
            </body>
        </html>
    );
}
