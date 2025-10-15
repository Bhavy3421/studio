import { AppProvider } from '@/context/app-context';

export default function LoginLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AppProvider>{children}</AppProvider>;
}
