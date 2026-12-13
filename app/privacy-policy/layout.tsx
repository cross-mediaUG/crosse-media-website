import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Weiterleitung…',
    robots: { index: false, follow: false },
};

export default function PrivacyPolicyLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
