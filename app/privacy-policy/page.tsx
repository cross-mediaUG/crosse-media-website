'use client';

import { useEffect } from 'react';

// Alte Adresse /privacy-policy (stand im abgelehnten App-Eintrag „Dreimann Old Achive“).
// Die Datenschutzhinweise stehen jetzt mit im Impressum, wie bei Dreimann. Der Server leitet per .htaccess um,
// diese Seite ist nur der Rückfall (z. B. in der Vorschau).
export default function PrivacyPolicyRedirect() {
    useEffect(() => {
        window.location.replace('../impressum/#datenschutz');
    }, []);

    return (
        <main className="min-h-screen flex items-center justify-center bg-zinc-900 text-zinc-300 p-6 text-center">
            <a href="../impressum/#datenschutz" className="text-cyan-400 underline underline-offset-4">
                Zu Impressum &amp; Datenschutz
            </a>
        </main>
    );
}
