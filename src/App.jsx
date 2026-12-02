import { createContext, useContext, useEffect, useState } from "react";
import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Services from "./pages/Services";
import PropertyManagement from "./pages/PropertyManagement";
import Listings from "./pages/Listings";
import CurrentListings from "./pages/CurrentListings";
import ListingDetail from "./pages/ListingDetail";
import Property from "./pages/Property";
import About from "./pages/About";
import FAQ from "./pages/FAQ";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
import Legal from "./pages/Legal";
const LanguageContext = createContext();
export const useLanguage = () => useContext(LanguageContext);
export default function App() {
  const [lang, setLang] = useState("en");
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  return <LanguageContext.Provider value={{ lang, setLang }}><Routes><Route element={<Layout />}>
    <Route path="/" element={<Home />} /><Route path="/services" element={<Services />} /><Route path="/services/property-management" element={<PropertyManagement />} /><Route path="/listings" element={<CurrentListings />} /><Route path="/listings/:slug" element={<ListingDetail />} />
    <Route path="/residential" element={<Listings />} /><Route path="/residential/:slug" element={<Property />} />
    <Route path="/about" element={<About />} /><Route path="/faq" element={<FAQ />} /><Route path="/contact" element={<Contact />} />
    <Route path="/privacy" element={<Legal type="privacy" />} /><Route path="/terms" element={<Legal type="terms" />} />
    <Route path="/ai-consultation" element={<Contact />} /><Route path="*" element={<NotFound />} />
  </Route></Routes></LanguageContext.Provider>;
}
