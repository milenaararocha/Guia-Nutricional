import React from 'react'
import Hero from '../components/Hero'
import About from '../components/About'
import IntoleranceCards from '../components/IntoleranceCards'
import SymptomGuide from '../components/SymptomGuide'
import FODMAPTable from '../components/FODMAPTable'
import DoctorPrep from '../components/DoctorPrep'
import FAQ from '../components/FAQ'
import DailyTips from '../components/DailyTips'

export default function Home() {
  return (
    <div className="animate-in fade-in duration-700">
      <Hero />
      <About />
      <IntoleranceCards />
      <SymptomGuide />
      <DailyTips />
      <FODMAPTable />
      <DoctorPrep />
      <FAQ />
    </div>
  )
}
