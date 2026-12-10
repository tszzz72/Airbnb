import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import ListingDetail from "./pages/ListingDetail";
import { DsLocaleProvider } from "./lib/i18n";
import "./tokens/tokens.css";
import "./assets/fonts";

const root = document.getElementById("root");
if (!root) throw new Error("웹 앱 root 요소를 찾을 수 없습니다.");

createRoot(root).render(
  <StrictMode>
    <DsLocaleProvider locale="en">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/listing" element={<ListingDetail />} />
        </Routes>
      </BrowserRouter>
    </DsLocaleProvider>
  </StrictMode>,
);
