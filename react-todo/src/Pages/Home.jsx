import React, { useContext } from 'react'
import Navbar from './Navbar'
import Footer from './Footer'
import { counterContext } from './CreateContext'

const Home = () => {
    const {count } = useContext(counterContext);
    
  return (
    <>
    <Navbar/>
    <h2>Welcome to Home {count}</h2>
    <Footer/>
    </>
  )
}

export default Home