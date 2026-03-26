import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import FloatingWhatsAppButton from "./components/FloatingWhatsAppButton";
import { ThemeProvider } from "./contexts/ThemeContext";
import CampaignLanding from "./pages/CampaignLanding";
import BlogPage from "./pages/BlogPage";
import Home from "./pages/Home";
import TreatmentsPage from "./pages/TreatmentsPage";


function Router() {
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/tratamentos"} component={TreatmentsPage} />
      <Route path={"/tratamentos/:slug"} component={TreatmentsPage} />
      <Route path={"/blog"} component={BlogPage} />
      <Route path={"/blog/:slug"} component={BlogPage} />
      <Route path={"/lp-avaliacao"} component={CampaignLanding} />
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}


function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="light"
      // switchable
      >
        <Router />
        <FloatingWhatsAppButton />
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
