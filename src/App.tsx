import { BrowserRouter, Route, Routes } from "react-router-dom";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { WhatsAppFab } from "@/components/layout/WhatsAppFab";
import HomePage from "@/pages/HomePage";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { TaxonomyProvider } from "@/contexts/TaxonomyContext";

export default function App() {
  return (
    <ThemeProvider>
      <TaxonomyProvider>
        <BrowserRouter>
          <div className="flex min-h-[100svh] flex-col bg-background text-foreground">
            <Header />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="*" element={<HomePage />} />
              </Routes>
            </main>
            <Footer />
          </div>
          <WhatsAppFab />
        </BrowserRouter>
      </TaxonomyProvider>
    </ThemeProvider>
  );
}
