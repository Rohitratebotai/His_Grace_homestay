import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import './App.css'
import PageNotFound from "./pages/pagenotfound/PageNotFound"
import Home from "./pages/home/Home"
import Navbar from "./components/commonComponents/navbar/Navbar"
import Footer from "./components/commonComponents/footer/Footer"
import ContactUs from "./pages/contactus/ContactUs"
import Homepage_PropertyDetails from "./components/homepage_components/homepage_Propertydetails/Homepage_PropertyDetails"
import About from "./pages/about/About"
import ScrollToTop from "./ScrollTop"
import TermsAndConditions from "./components/termsAndConditions/TermsAndConditions"
import PrivacyPolicy from "./pages/t&c/PrivacyPolicy"
import CancellationPolicy from "./pages/t&c/CancellationPolicy"
import ShippingAndDeliveryPolicy from "./pages/t&c/ShippingAndDeliveryPolicy"
import TermsAndConditionsPolicy from "./pages/t&c/TermsAndConditionsPolicy"
import Homepage_Properties from "./components/homepage_components/homepage_Properties/Homepage_Properties"

function App() {

  return (
    <>
      <Router>
        <Navbar />
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path={'/contact'} element={<ContactUs />} />
          {/* Category Page */}
          <Route path="/category/:slug" element={<Homepage_Properties />} />

          <Route path={'/property_details/:id'} element={<Homepage_PropertyDetails />} />
          <Route path={"/terms-and-conditions"} element={<TermsAndConditions />} />
          <Route path={"/privacy-policy"} element={<PrivacyPolicy />} />
          <Route path={"/cancellation-policy"} element={<CancellationPolicy />} />
          <Route path={"/disclaimer"} element={<ShippingAndDeliveryPolicy />} />
          <Route path={"/terms-and-conditions-policy"} element={<TermsAndConditionsPolicy />} />
          <Route path="/*" element={<PageNotFound />} />
        </Routes>
        <Footer />
      </Router>
    </>
  )
}

export default App