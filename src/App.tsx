import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import HumanResourcesPage from "./pages/HumanResourcesPage";
import ProfessionalGolfPage from "./pages/ProfessionalGolfPage";
import AuthorPublishingPage from "./pages/AuthorPublishingPage";
import ProfessionalModellingPage from "./pages/ProfessionalModellingPage";
import PublicationsPressPage from "./pages/PublicationsPressPage";
import MediaArchivePage from "./pages/MediaArchivePage";
import ContactPage from "./pages/ContactPage";
import LegalPage from "./pages/LegalPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          {/* Main 9 Sections + Home */}
          <Route path="/" element={<HomePage />} />
          <Route path="/about-stacey-soans" element={<AboutPage />} />
          <Route path="/human-resources" element={<HumanResourcesPage />} />
          <Route path="/professional-golf" element={<ProfessionalGolfPage />} />
          <Route path="/author-publishing" element={<AuthorPublishingPage />} />
          <Route path="/professional-modelling" element={<ProfessionalModellingPage />} />
          <Route path="/publications-press" element={<PublicationsPressPage />} />
          <Route path="/media-archive" element={<MediaArchivePage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/legal" element={<LegalPage />} />

          {/* Extended SEO & Entity URLs */}
          <Route path="/about-stacey-soans-toronto-canada" element={<AboutPage />} />
          <Route path="/stacey-soans-biography-professional-background" element={<AboutPage />} />
          <Route path="/stacey-soans-biography" element={<AboutPage />} />

          <Route path="/stacey-soans-human-resources-business-partner" element={<HumanResourcesPage />} />
          <Route path="/stacey-soans-human-resources" element={<HumanResourcesPage />} />
          <Route path="/human-resources-business-partner" element={<HumanResourcesPage />} />

          <Route path="/stacey-soans-professional-golfer-golf-writer" element={<ProfessionalGolfPage />} />
          <Route path="/stacey-soans-professional-golf" element={<ProfessionalGolfPage />} />
          <Route path="/professional-golfer-golf-writer" element={<ProfessionalGolfPage />} />

          <Route path="/stacey-soans-author-fairways-and-femininity" element={<AuthorPublishingPage />} />
          <Route path="/stacey-soans-author-publishing" element={<AuthorPublishingPage />} />
          <Route path="/fairways-and-femininity" element={<AuthorPublishingPage />} />

          <Route path="/stacey-soans-professional-model-toronto" element={<ProfessionalModellingPage />} />
          <Route path="/stacey-soans-professional-modelling" element={<ProfessionalModellingPage />} />
          <Route path="/professional-model" element={<ProfessionalModellingPage />} />

          <Route path="/stacey-soans-publications-media-press" element={<PublicationsPressPage />} />
          <Route path="/stacey-soans-publications-press" element={<PublicationsPressPage />} />
          <Route path="/publications-and-press" element={<PublicationsPressPage />} />

          <Route path="/stacey-soans-digital-encyclopedia-media-archive" element={<MediaArchivePage />} />
          <Route path="/stacey-soans-media-archive" element={<MediaArchivePage />} />
          <Route path="/digital-media-archive" element={<MediaArchivePage />} />

          <Route path="/stacey-soans-contact-inquiries" element={<ContactPage />} />
          <Route path="/stacey-soans-contact" element={<ContactPage />} />

          <Route path="/stacey-soans-legal-representation-and-notice" element={<LegalPage />} />
          <Route path="/stacey-soans-legal" element={<LegalPage />} />

          {/* WordPress compatibility route aliases */}
          <Route path="/who-is-stacey-soans" element={<Navigate to="/about-stacey-soans" replace />} />
          <Route path="/golf-author" element={<Navigate to="/professional-golf" replace />} />
          <Route path="/modelling" element={<Navigate to="/professional-modelling" replace />} />
          <Route path="/publications" element={<Navigate to="/publications-press" replace />} />
          <Route path="/legal-representation-and-notice" element={<Navigate to="/legal" replace />} />
          <Route path="/lawyers" element={<Navigate to="/legal" replace />} />

          {/* Fallback 404 Route */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
