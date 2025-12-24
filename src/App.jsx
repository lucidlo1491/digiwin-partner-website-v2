import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import WhyDigiwinPage from './pages/WhyDigiwinPage';
import ProductsPage from './pages/ProductsPage';
import SolutionsPage from './pages/SolutionsPage';
import ContactPage from './pages/ContactPage';
import T100Page from './pages/products/T100Page';
import EMESPage from './pages/products/EMESPage';
import WMSPage from './pages/products/WMSPage';
import BMPPage from './pages/products/BMPPage';
import AiGPPage from './pages/products/AiGPPage';
import './index.css';

function App() {
  return (
    <Router basename="/digiwin-partner-website-v2">
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/why-digiwin" element={<WhyDigiwinPage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/products/t100" element={<T100Page />} />
            <Route path="/products/emes" element={<EMESPage />} />
            <Route path="/products/wms" element={<WMSPage />} />
            <Route path="/products/bmp" element={<BMPPage />} />
            <Route path="/products/aigp" element={<AiGPPage />} />
            <Route path="/solutions" element={<SolutionsPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
