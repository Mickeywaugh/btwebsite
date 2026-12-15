import { Routes, Route } from 'react-router'
import ScrollToTop from '@/components/ScrollToTop'
import Home from './pages/Home'
import ProductsHub from './pages/ProductsHub'
import ProductPage from './pages/ProductPage'
import StockPage from './pages/StockPage'
import ApplicationsHub from './pages/ApplicationsHub'
import ApplicationPage from './pages/ApplicationPage'
import ManufacturingPage from './pages/ManufacturingPage'
import QualityPage from './pages/QualityPage'
import CompanyPage from './pages/CompanyPage'
import NewsroomPage from './pages/NewsroomPage'
import FaqPage from './pages/FaqPage'
import ContactPage from './pages/ContactPage'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<ProductsHub />} />
        <Route path="/products/:slug" element={<ProductPage />} />
        <Route path="/stock" element={<StockPage />} />
        <Route path="/applications" element={<ApplicationsHub />} />
        <Route path="/applications/:slug" element={<ApplicationPage />} />
        <Route path="/manufacturing" element={<ManufacturingPage />} />
        <Route path="/quality" element={<QualityPage />} />
        <Route path="/company" element={<CompanyPage />} />
        <Route path="/newsroom" element={<NewsroomPage />} />
        <Route path="/faq" element={<FaqPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  )
}
