import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { AppProvider } from '@/context/app-context';
import { AIAssistant } from '@/components/ai-assistant';

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AppProvider>
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow">{children}</main>
        <Footer />
        <AIAssistant />
      </div>
    </AppProvider>
  );
}
