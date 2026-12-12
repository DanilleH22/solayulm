
import React from "react";
import {
  BrowserRouter as Router,
  Route,
  Routes
} from "react-router-dom";

import Homepage from "./pages/homepage/Homepage.jsx";
import Rooms from "./pages/homepage/Rooms.jsx";
import DecompressionBay from "./pages/homepage/DecompressionBay.jsx";
import AirlockJournal from "./pages/homepage/AirlockJournal.jsx";
import ObservationDeck from "./pages/homepage/ObservationDeck.jsx";
import Testing from "./pages/homepage/testing.jsx";
import CommCenter from "./pages/homepage/CommCenter.jsx";
import VoidChat from "./pages/homepage/VoidChat.jsx";
import HoloRoom from "./pages/homepage/HoloRoom.jsx";
import AiCompanion from "./pages/homepage/AiCompanion.jsx";
import AboutPage from "./pages/homepage/About.jsx";
import HelpPage from "./pages/homepage/HelpAvailable.jsx";
import Homepage2 from "./pages/homepage/Homepage2.jsx";
import ToolKit from "./pages/homepage/ToolKit.jsx";
import InnerSense from "./pages/homepage/InnerSenseJournal.jsx";
import ColoringTheCosmo from "./pages/homepage/ColoringTheCosmoJournal.jsx";
import Shop from "./pages/homepage/Shop.jsx";
import PurchaseSuccess from "./pages/homepage/PurchaseSuccess.jsx";
import StillBecomingBook from "./pages/homepage/StillBecomingBook.jsx";
import TimeCapsules from "./pages/homepage/TimeCapsule.jsx";
import PrivacyPolicy from "./pages/homepage/PrivacyPolicy.jsx";
import TermsOfService from "./pages/homepage/TermsOfService";
import CookiePolicy from "./pages/homepage/CookiePolicy";
import WellbeingDisclaimer from "./pages/homepage/WellbeingDisclaimer";
import DriftLounge from "./pages/homepage/DriftLounge";

import NavBar from "../src/components/NavBar.jsx";
import Footer from "../src/components/Footer.jsx";
import GoToTop from "../src/components/GoToTop.jsx";

import {
  PageTransitionProvider
} from "../src/components/PageTransition.jsx";

import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

const AppContent = () => {
  return (
    <PageTransitionProvider>
      <div className="App">
        <NavBar />

        <div className="page-content">
          <GoToTop />

          <Routes>
            <Route path="/" element={<Homepage />} />
            <Route path="/Rooms" element={<Rooms />} />
            <Route path="/DecompressionBay" element={<DecompressionBay />} />
            <Route path="/AirlockJournal" element={<AirlockJournal />} />
            <Route path="/ObservationDeck" element={<ObservationDeck />} />
            <Route path="/CommCenter" element={<CommCenter />} />
            <Route path="/VoidChat" element={<VoidChat />} />
            <Route path="/HoloRoom" element={<HoloRoom />} />
            <Route path="/testing" element={<Testing />} />
            <Route path="/cosmicCompanion" element={<AiCompanion />} />
            <Route path="/AboutPage" element={<AboutPage />} />
            <Route path="/HelpPage" element={<HelpPage />} />
            <Route path="/Toolkit" element={<ToolKit />} />
            <Route path="/Homepage2" element={<Homepage2 />} />
            <Route path="/Shop" element={<Shop />} />
            <Route path="/Shop/ColoringTheCosmoJournal" element={<ColoringTheCosmo />} />
            <Route path="/Shop/InnerSenseJournal" element={<InnerSense />} />
            <Route path="/Shop/StillBecomingBook" element={<StillBecomingBook />} />
            <Route path="/purchase-success" element={<PurchaseSuccess />} />
            <Route path="/TimeCapsules" element={<TimeCapsules />} />
            <Route path="/Privacy-Policy" element={<PrivacyPolicy />} />
            <Route path="/terms-of-service" element={<TermsOfService />} />
            <Route path="/cookies" element={<CookiePolicy />} />
            <Route path="/wellbeing-disclaimer" element={<WellbeingDisclaimer />} />
            <Route path="/drift-lounge" element={<DriftLounge />} />

            <Route path="*" element={<h1>Page not found!</h1>} />
          </Routes>
        </div>

        <Footer />
      </div>
    </PageTransitionProvider>
  );
};

const App = () => {
  return (
    <Router>
      <AppContent />
    </Router>
  );
};

export default App;
