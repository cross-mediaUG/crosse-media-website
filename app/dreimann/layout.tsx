import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Weiterleitung…',
    robots: {
        index: false,
        follow: false,
        nocache: true,
        googleBot: {
            index: false,
            follow: false,
            noimageindex: true,
        },
    },
};

export default function DreimannRedirectLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}