import { lazy } from 'react'
import { Routes, Route } from 'react-router-dom'
import { Layout } from '@/components/Layout/Layout'

// Route-level code splitting — each page is its own chunk.
const Home = lazy(() => import('@/pages/Home'))
const About = lazy(() => import('@/pages/About'))
const Activities = lazy(() => import('@/pages/Activities'))
const Onam = lazy(() => import('@/pages/Onam'))
const FutureVision = lazy(() => import('@/pages/FutureVision'))
const Gallery = lazy(() => import('@/pages/Gallery'))
const Contact = lazy(() => import('@/pages/Contact'))
const NotFound = lazy(() => import('@/pages/NotFound'))

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="activities" element={<Activities />} />
        <Route path="onam" element={<Onam />} />
        <Route path="vision" element={<FutureVision />} />
        <Route path="gallery" element={<Gallery />} />
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
