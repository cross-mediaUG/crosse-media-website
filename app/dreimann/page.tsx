'use client';

import { useEffect } from 'react';

const TARGET_URL = 'https://dreimann-app.de';

export default function DreimannRedirectPage() {
    useEffect(() => {
        window.location.replace(TARGET_URL);
    }, []);

    return (
        <main className="min-h-screen w-full bg-[#0d0906] text-white flex flex-col items-center justify-center p-6 text-center">
            <p className="text-lg text-[#F0DD91] mb-3">
                Du wirst zu Dreimann weitergeleitet …
            </p>
            <a
                href={TARGET_URL}
                className="text-sm text-neutral-300 underline underline-offset-4 hover:text-[#F0DD91]"
            >
                Falls du nicht automatisch weitergeleitet wirst, hier klicken
            </a>
        </main>
    );
}