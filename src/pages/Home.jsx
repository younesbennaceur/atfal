import React from 'react'
import Hero from '../components/Hero'
import Pedagogy from '../components/Pedagogy'
import Impact from '../components/Impact'
import ToolsSection from '../components/Tool'
import Podcast from '../components/Podcast'
import Testimonials from '../components/Testimonials'
import News from '../components/Blog'



// Note: J'ai ajouté les IDs correspondants aux liens de ta navbar
export default function Home() {
  return (
    <div className="bg-gray-50">
      
       
            <Hero/>
            <Pedagogy/>
            <Impact/>
            <ToolsSection/>
            <Podcast/>
            <Testimonials/>
            <News/>
       
        

       
           
       
      
    </div>
  )
}