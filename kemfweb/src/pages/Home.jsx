import React from 'react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Chat from '../components/Chat'
import Resource from '../components/Resource'
import SignupSection from '../components/SignupSection'
import TestimonyCarousel from '../components/TestimonyCarousel'

const Home = () => {
  return (
    <div>
        <Hero />
        <Chat />
        <Resource />
        <TestimonyCarousel />
        <SignupSection />
    </div>
  )
}

export default Home