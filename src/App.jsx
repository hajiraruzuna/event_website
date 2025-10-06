import React from 'react'
import Header from './components/header/Header.jsx'
import Footer from './components/footer/Footer.jsx'
import Events_details_section from './components/events_details_section/events_details_section.jsx'
import Schedule_section from './components/schedule_section/schedule_section.jsx'


function App() {
  

  return (
    <>
      <div>
        <Header />
        <Events_details_section />
        <Schedule_section />
        <Footer />
       
      </div>
      
    </>
  )
}

export default App
