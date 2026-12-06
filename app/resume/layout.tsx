import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: { absolute: 'Resume — Jesse Hernandez' },
  description:
    'Resume for Jesse Hernandez (jessebubble), full-stack software engineer in San Antonio, TX.',
};

export default function ResumeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
