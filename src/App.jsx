import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import SedesEnterpriseView from "./pages/sedes-enterprise-view";
import SedesInvestorView from "./pages/sedes-investor-view";
import SedesPlatformView from "./pages/sedes-platform-enhanced";

export default function App() {
  return (
    <BrowserRouter basename="/sedes-app">
      <Routes>
        <Route path="/" element={<Navigate to="/sedesplatform" replace />} />

        <Route path="/sedesenterprise" element={<SedesEnterpriseView />} />
        <Route path="/sedesinvestor" element={<SedesInvestorView />} />
        <Route path="/sedesplatform" element={<SedesPlatformView />} />

        <Route path="*" element={<Navigate to="/sedesplatform" replace />} />
      </Routes>
    </BrowserRouter>
  );
}