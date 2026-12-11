import { Navigate, Route, Routes } from "react-router";
import { RootLayout } from "@/components/root-layout";
import HomePage from "@/pages/home";
import AboutPage from "@/pages/about";
import ApproachPage from "@/pages/approach";
import InsightsPage from "@/pages/insights";
import JoinPage from "@/pages/join";
import ContactPage from "@/pages/contact";
import DisclaimerPage from "@/pages/disclaimer";
import DisclosurePage from "@/pages/disclosure";
import RiskDisclosurePage from "@/pages/risk-disclosure";
import PrivacyPolicyPage from "@/pages/privacy-policy";
import NotFoundPage from "@/pages/not-found";

export default function App() {
  return (
    <Routes>
      <Route element={<RootLayout />}>
        <Route index element={<HomePage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="approach" element={<ApproachPage />} />
        <Route path="insights" element={<InsightsPage />} />
        <Route path="join" element={<JoinPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="disclaimer" element={<DisclaimerPage />} />
        <Route path="disclosure" element={<DisclosurePage />} />
        <Route path="risk-disclosure" element={<RiskDisclosurePage />} />
        <Route path="privacy-policy" element={<PrivacyPolicyPage />} />

        {/* Old paths (cstrades.in + earlier build). Client-side only — add
            real 301s at the host too, see vercel.json. */}
        <Route path="our-story" element={<Navigate to="/about" replace />} />
        <Route path="contact-us" element={<Navigate to="/contact" replace />} />
        <Route path="blogs" element={<Navigate to="/insights" replace />} />
        <Route path="technology" element={<Navigate to="/approach" replace />} />

        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
