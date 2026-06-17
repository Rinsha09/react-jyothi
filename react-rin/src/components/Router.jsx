import React from 'react'
import {Routes,Route,Link,BrowserRouter} from 'react-router-dom'
import Homepage from './components/Homepage'
import AboutPage from './components/AboutPage'
import ContactPage from './components/ContactPage'

const Router = () => {
  return(
    <>
    <BrowserRouter>
    <nav>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
    </nav>
    <Routes>
        <Route path="/" element={<Homepage></Homepage>}/>
        <Route path="/about" element={<AboutPage></AboutPage>}/>
        <Route path="/contact" element={<ContactPage></ContactPage>}/>

    </Routes>
    </BrowserRouter>
    </>
  )
}

export default Router