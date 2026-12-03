import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "./components/MainLayout";

import Dashboard from "./pages/Dashboard";
import Transactions from "./pages/Transactions";
import FraudAlerts from "./pages/FraudAlerts";
import NetworkAnalysis from "./pages/NetworkAnalysis";
import Investigations from "./pages/Investigations";
import TransactionSimulator from "./pages/TransactionSimulator";
import MLEvaluation from "./pages/MLEvaluation";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="transactions" element={<Transactions />} />
          <Route path="alerts" element={<FraudAlerts />} />
          <Route path="network" element={<NetworkAnalysis />} />
          <Route path="investigations" element={<Investigations />} />
          <Route path="simulator" element={<TransactionSimulator />} />
          <Route path="ml-evaluation" element={<MLEvaluation />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
