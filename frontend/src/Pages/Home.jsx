import React from 'react'
import Header from '../components/Header'
import Hero from '../components/hero'
import Products from '../components/Products'
import Greeting from '../components/Greeting'
import Footer from '../components/Footer'

const Home = () => {
    return (
        <>
            {/* <Header /> */}
            <Hero />
            <Products />
            <Greeting />
            <Footer />
        </>
    )
}

export default Home
