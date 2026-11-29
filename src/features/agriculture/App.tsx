import { Route, Switch } from "wouter";
import { lazy, Suspense, useEffect } from "react";
import "./gateway.css";
import Home from "./pages/home";
import { Layout } from "./components/layout";
import { Provider } from "./components/provider";
import { extractIncomingSsoToken, bridgeKenyaOneSession } from "./lib/kenyaoneSsoBridge";

const SignIn = lazy(() => import("./pages/account").then((m) => ({ default: m.SignIn })));
const Dashboard = lazy(() => import("./pages/account").then((m) => ({ default: m.Dashboard })));
const Admin = lazy(() => import("./pages/account").then((m) => ({ default: m.Admin })));
const Marketplace = lazy(() => import("./pages/marketplace"));
const StartBusiness = lazy(() =>
  import("./pages/tools").then((m) => ({ default: m.StartBusiness })),
);
const Youth = lazy(() => import("./pages/tools").then((m) => ({ default: m.Youth })));
const SmartFarming = lazy(() => import("./pages/tools").then((m) => ({ default: m.SmartFarming })));
const Training = lazy(() => import("./pages/tools").then((m) => ({ default: m.Training })));
const Counties = lazy(() => import("./pages/tools").then((m) => ({ default: m.Counties })));
const Sectors = lazy(() => import("./pages/resources").then((m) => ({ default: m.Sectors })));
const SectorDetail = lazy(() =>
  import("./pages/resources").then((m) => ({ default: m.SectorDetail })),
);
const Government = lazy(() => import("./pages/resources").then((m) => ({ default: m.Government })));
const Finance = lazy(() => import("./pages/resources").then((m) => ({ default: m.Finance })));
const Logistics = lazy(() => import("./pages/resources").then((m) => ({ default: m.Logistics })));
const ExportKenya = lazy(() =>
  import("./pages/resources").then((m) => ({ default: m.ExportKenya })),
);
const News = lazy(() => import("./pages/resources").then((m) => ({ default: m.News })));
const SearchPage = lazy(() => import("./pages/resources").then((m) => ({ default: m.SearchPage })));
const Legal = lazy(() => import("./pages/resources").then((m) => ({ default: m.Legal })));
const NotFound = lazy(() => import("./pages/resources").then((m) => ({ default: m.NotFound })));
const InvestPortal = lazy(() => import("./pages/InvestPortal"));
const FaqPage = lazy(() => import("./components/Faq").then((m) => ({ default: m.FaqPage })));
const KnowledgePage = lazy(() =>
  import("./pages/resources").then((m) => ({ default: m.KnowledgePage })),
);
const SustainablePage = lazy(() =>
  import("./pages/resources").then((m) => ({ default: m.SustainablePage })),
);
const DirectoryPage = lazy(() =>
  import("./pages/resources").then((m) => ({ default: m.DirectoryPage })),
);
const WeatherPage = lazy(() =>
  import("./pages/resources").then((m) => ({ default: m.WeatherPage })),
);
const CropCalendarPage = lazy(() =>
  import("./pages/resources").then((m) => ({ default: m.CropCalendarPage })),
);
const FarmBudgetPage = lazy(() =>
  import("./pages/resources").then((m) => ({ default: m.FarmBudgetPage })),
);
const LivestockPlannerPage = lazy(() =>
  import("./pages/resources").then((m) => ({ default: m.LivestockPlannerPage })),
);
const AgriGame3D = lazy(() => import("./components/AgriGame3D"));
const AgriBioscienceLab = lazy(() => import("./components/AgriBioscienceLab"));
const AgriAiStudioSuite = lazy(() => import("./components/AgriAiStudioSuite"));
const HverlyLiquidPipeline = lazy(() => import("./components/HverlyLiquidPipeline"));
const InvestMatchmakerPage = lazy(() => import("./pages/InvestMatchmakerPage"));
const InternationalStandardsPage = lazy(() => import("./pages/InternationalStandardsPage"));
const AgriAiPage = lazy(() => import("./pages/AgriAiPage"));

export default function App() {
  // Listen for incoming KenyaOne National Platform SSO assertions
  useEffect(() => {
    const ssoToken = extractIncomingSsoToken();
    if (ssoToken) {
      bridgeKenyaOneSession(ssoToken).then((res) => {
        if (res.success) {
          // Clean the query string without reloading
          const url = new URL(window.location.href);
          url.searchParams.delete("kenyaone_token");
          url.searchParams.delete("sso_token");
          window.history.replaceState({}, document.title, url.toString());
        }
      });
    }
  }, []);

  return (
    <Provider>
      <Suspense fallback={<div className="container loading-state">Opening your gateway…</div>}>
        <Switch>
          {/* Interactive Shamba Operations Farm Simulator */}
          <Route path="/game" component={AgriGame3D} />

          {/* Full-Viewport Liquid Video Pipeline Navigation */}
          <Route path="/pipeline" component={HverlyLiquidPipeline} />
          <Route path="/applications" component={HverlyLiquidPipeline} />

          {/* Dedicated Global Investment & Bilateral Partnership Portal */}
          <Route path="/invest" component={InvestPortal} />
          <Route path="/global-investment" component={InvestPortal} />
          <Route path="/matchmaker" component={InvestMatchmakerPage} />
          <Route path="/invest-matchmaker" component={InvestMatchmakerPage} />

          {/* Standard KenyaOne Agriculture Pages with official Layout */}
          <Route>
            <Layout>
              <Switch>
                <Route path="/" component={Home} />
                <Route path="/sectors" component={Sectors} />
                <Route path="/sectors/:slug" component={SectorDetail} />
                <Route path="/marketplace" component={Marketplace} />
                <Route path="/government" component={Government} />
                <Route path="/finance" component={Finance} />
                <Route path="/logistics" component={Logistics} />
                <Route path="/export" component={ExportKenya} />
                <Route path="/news" component={News} />
                <Route path="/search" component={SearchPage} />
                <Route path="/start" component={StartBusiness} />
                <Route path="/youth" component={Youth} />
                <Route path="/smart-farming" component={SmartFarming} />
                <Route path="/training" component={Training} />
                <Route path="/counties" component={Counties} />
                <Route path="/knowledge" component={KnowledgePage} />
                <Route path="/sustainable" component={SustainablePage} />
                <Route path="/international-standards" component={InternationalStandardsPage} />
                <Route path="/standards" component={InternationalStandardsPage} />
                <Route path="/usda-farm-africa" component={InternationalStandardsPage} />
                <Route path="/directory" component={DirectoryPage} />
                <Route path="/weather" component={WeatherPage} />
                <Route path="/science" component={AgriBioscienceLab} />
                <Route path="/biotech" component={AgriBioscienceLab} />
                <Route path="/ai-studio" component={AgriAiStudioSuite} />
                <Route path="/agri-ai" component={AgriAiPage} />
                <Route path="/ai" component={AgriAiPage} />
                <Route path="/tools/crop-calendar" component={CropCalendarPage} />
                <Route path="/tools/farm-budget" component={FarmBudgetPage} />
                <Route path="/tools/livestock" component={LivestockPlannerPage} />
                <Route path="/sign-in" component={SignIn} />
                <Route path="/dashboard" component={Dashboard} />
                <Route path="/admin" component={Admin} />
                <Route path="/faq" component={FaqPage} />
                <Route path="/about" component={Legal} />
                <Route path="/privacy" component={Legal} />
                <Route path="/terms" component={Legal} />
                <Route component={NotFound} />
              </Switch>
            </Layout>
          </Route>
        </Switch>
      </Suspense>
    </Provider>
  );
}
