import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import "./index.css";
import App from "./App.tsx";
import MainScreen from "./Containers/Main/index.tsx";
import ServiceIntroduceScreen from "./Containers/ServiceIntroduce/index.tsx";
import Header from "./Containers/Header/index.tsx";
import AboutPogeunScreen from "./Containers/AboutPogeun/index.tsx";
import PriceGuide from "./Containers/priceGuide/index.tsx";
import ScrollToTop from "./Components/ScrollToTop/ScrollToTop.tsx";
import KakaoButton from "./Components/KakaoButton/KakaoButton.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <ScrollToTop />
      <Header />
      <KakaoButton />
      <Routes>
        <Route path="/" element={<MainScreen />} />
        <Route path="/serviceintroduce" element={<ServiceIntroduceScreen />} />
        <Route path="/aboutPogeun" element={<AboutPogeunScreen />} />
        <Route path="/priceGuide" element={<PriceGuide />} />
      </Routes>
      <Analytics />
    </BrowserRouter>
  </StrictMode>,

  // <StrictMode>
  //   <App />
  // </StrictMode>,
);
