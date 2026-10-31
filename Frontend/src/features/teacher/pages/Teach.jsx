import React from 'react'
import Hero from '../components/teach/Hero'
import TeacherFeature from '../components/teach/TeacherFeature'
import Steps from '../components/teach/Steps'
import Features from '../components/teach/Features'
import TeacherCta from '../components/teach/TeacherCta'

const Teach = () => {
  return (
    <div className='w-full '>
      {/* hero-section */}
      <Hero />
      {/* why teach on SkillNest */}
      <TeacherFeature />
      {/* steps */}
      <Steps />
      {/* features */}
      <Features />
      {/* cta */}
      <TeacherCta />
    </div>
  )
}

export default Teach