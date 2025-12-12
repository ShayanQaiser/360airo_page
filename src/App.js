import React from 'react';
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import Dashboard from "./pages/Dashboard";
import EmailLists from "./pages/EmailLists";
import EmailAccounts from "./pages/EmailAccounts";
import UploadEmailList from "./pages/UploadEmailList";
import Campaign from "./pages/campaign/Campaign";
import Create from "./pages/campaign/Create";
import ChooseApproach from "./pages/campaign/ChooseApproach";
import ConfigureAI from "./pages/campaign/ConfigureAI";
import AiConfigure from "./pages/campaign/AiConfigure";
import AiFinalConfig from "./pages/campaign/AiFinalConfig";
import SelectTargetAudience from "./pages/campaign/SelectTargetAudience";
import AiEmailPreview from "./pages/campaign/AiEmailPreview";
import ValidateSend from "./pages/campaign/ValidateSend";
import Analytics404 from "./pages/Analytics404";



import { BrowserRouter,Route,Routes } from 'react-router-dom'


function App() {
  return (
    <BrowserRouter>
      <Sidebar />
      <Topbar />

      <div className="main-content">
        <Routes>
          {/* MAIN PAGES */}
          <Route path="/" element={<Dashboard />} ></Route>
          <Route path="/email-lists" element={<EmailLists />} ></Route>
          <Route path="/email-lists/upload" element={<UploadEmailList />} />
          <Route path="/email-accounts" element={<EmailAccounts />} />

          {/* Campaign Pages */}
          <Route path="/campaigns" element={<Campaign />} />
          <Route path="/campaigns/create" element={<Create />} />
          <Route path="/campaigns/choose-approach" element={<ChooseApproach />} />

          {/* Ai setup + Ai Flow */}
          <Route path="/campaign/ai-setup" element={<ConfigureAI />} />
          <Route path="/campaign/ai-flow" element={<AiConfigure />} />
          <Route path="/campaign/ai-personalized/configure" element={<AiFinalConfig />} />
          <Route path="/campaign/ai-personalized/target-audience" element={<SelectTargetAudience />} />
          <Route path="/campaign/ai-personalized/preview" element={<AiEmailPreview />} />
          <Route path="/campaign/ai-personalized/validate" element={<ValidateSend />} />

          {/* Analytics route */}
          <Route path="/analytics" element={<Analytics404 />} />
          

        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App