import { useState } from 'react'
import './App.css'
//import Footer from './components/footer'
 //import Header from './components/Header'
 //import Herobanner from './components/Herobanner'
 import Services from './components/Services'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    {/* <Header/>  */}
     {/* <Herobanner/>  */}
    {/* <Footer/> */}
     <Services/>
     
    

    </>
  )  
}

export default App
