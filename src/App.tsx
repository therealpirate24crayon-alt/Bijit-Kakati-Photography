import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

import { Nav } from "@/components/sections/Nav";
import { Hero } from "@/components/sections/Hero";
import { PressBar } from "@/components/sections/PressBar";
import { Stats } from "@/components/sections/Stats";
import { Occasions } from "@/components/sections/Occasions";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Pricing } from "@/components/sections/Pricing";
import { Cities } from "@/components/sections/Cities";
import { WhyLove } from "@/components/sections/WhyLove";
import { Privacy } from "@/components/sections/Privacy";
import { Gallery } from "@/components/sections/Gallery";
import { Reviews } from "@/components/sections/Reviews";
import { FAQ } from "@/components/sections/FAQ";
import { Newsletter } from "@/components/sections/Newsletter";
import { Footer } from "@/components/sections/Footer";
import { CookieBanner } from "@/components/sections/CookieBanner";

const queryClient = new QueryClient();

function Home() {
  return (
    <div className="min-h-screen w-full bg-background flex flex-col font-sans text-foreground">
      <Nav />
      <main className="flex-1 w-full overflow-hidden">
        <Hero />
        <PressBar />
        <Stats />
        <Occasions />
        <HowItWorks />
        <Pricing />
        <Cities />
        <WhyLove />
        <Privacy />
        <Gallery />
        <Reviews />
        <FAQ />
        <Newsletter />
      </main>
      <Footer />
      <CookieBanner />
    </div>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
