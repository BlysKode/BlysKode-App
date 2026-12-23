import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Routes, Route } from 'react-router-dom'

import Layout from './components/Layout'
import Home from './pages/Home'
import ServicesOverview from './pages/ServicesOverview'
import ServiceDetail from './pages/ServiceDetail'
import About from './pages/About'
import Contact from './pages/Contact'
import Blog from './pages/Blog'
import BlogPost from './pages/BlogPost'
import HireHub from './pages/HireHub'
import HireDetail from './pages/HireDetail'
import Portfolio from './pages/Portfolio'
import CaseStudy from './pages/CaseStudy'
import WooCommerceLanding from './pages/WooCommerceLanding'
import NotFound from './pages/NotFound'

gsap.registerPlugin(useGSAP, ScrollTrigger)

export default function App({ articles }) {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<ServicesOverview />} />
        <Route path="/services/:slug" element={<ServiceDetail />} />
        <Route path="/hire-developers" element={<HireHub />} />
        <Route path="/hire-developers/:slug" element={<HireDetail />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/portfolio/:slug" element={<CaseStudy />} />
        <Route path="/woocommerce-development" element={<WooCommerceLanding />} />
        <Route path="/about" element={<About />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<BlogPost articles={articles} />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
