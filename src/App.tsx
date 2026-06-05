import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AppShell } from '@/components/layout/AppShell'
import { Landing } from '@/pages/Landing'
import { IntakePage } from '@/pages/Intake'
import { MarketValidation } from '@/pages/MarketValidation'
import { CustomerGap } from '@/pages/CustomerGap'
import { Competitive } from '@/pages/Competitive'
import { Pricing } from '@/pages/Pricing'
import { Setup } from '@/pages/Setup'
import { Financial } from '@/pages/Financial'
import { Brand } from '@/pages/Brand'
import { Roadmap } from '@/pages/Roadmap'
import { CommandCenter } from '@/pages/CommandCenter'
import { SavedBusinesses } from '@/pages/SavedBusinesses'
import { SampleReportLoader } from '@/pages/SampleReportLoader'

export default function App() {
  return (
    <BrowserRouter>
      <AppShell>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/intake" element={<IntakePage />} />
          <Route path="/validation" element={<MarketValidation />} />
          <Route path="/customer-gap" element={<CustomerGap />} />
          <Route path="/competitive" element={<Competitive />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/setup" element={<Setup />} />
          <Route path="/financial" element={<Financial />} />
          <Route path="/brand" element={<Brand />} />
          <Route path="/roadmap" element={<Roadmap />} />
          <Route path="/command-center" element={<CommandCenter />} />
          <Route path="/saved" element={<SavedBusinesses />} />
          <Route path="/sample" element={<SampleReportLoader />} />
        </Routes>
      </AppShell>
    </BrowserRouter>
  )
}
