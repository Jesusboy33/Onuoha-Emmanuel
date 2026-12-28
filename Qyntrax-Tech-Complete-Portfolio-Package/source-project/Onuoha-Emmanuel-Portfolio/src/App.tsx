import { Routes, Route } from 'react-router'
import { MotionConfig } from 'framer-motion'
import { StudioProvider, useStudio } from '@/context/StudioContext'
import Home from './pages/Home'

function AppRoutes() {
  const { motionEnabled } = useStudio()
  return (
    <MotionConfig reducedMotion={motionEnabled ? 'never' : 'always'}>
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </MotionConfig>
  )
}

export default function App() {
  return (
    <StudioProvider>
      <AppRoutes />
    </StudioProvider>
  )
}
