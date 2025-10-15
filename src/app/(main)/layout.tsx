import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { AppProvider } from '@/context/app-context';
import { AIAssistant } from '@/components/ai-assistant';
import { ThemeProvider } from '@/components/theme-provider';

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      <AppProvider>
        <div className="flex flex-col min-h-screen">
          <Header />
          <main className="flex-grow">{children}</main>
          <Footer />
          <AIAssistant />
        </div>
      </AppProvider>
    </ThemeProvider>
  );
}
