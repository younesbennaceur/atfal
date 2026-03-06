import React from 'react'
import Hero from '../components/Hero'
import Pedagogy from '../components/Pedagogy'
import Impact from '../components/Impact'
import ToolsSection from '../components/Tool'



// Note: J'ai ajouté les IDs correspondants aux liens de ta navbar
export default function Home() {
  return (
    <div className="bg-gray-50">
      
       
            <Hero/>
            <Pedagogy/>
            <Impact/>
            <ToolsSection/>
       
        

       
           
       
      
    </div>
  )
}