
import HomePage from '@/components/Hero'
import React from 'react'
import About from './about/page'
import Timer from './timer/page'
import Watch from './watch/page'

const Home = () => {
  return (
    <div >
      <HomePage/>
      <Timer/>
      <About/>
      <Watch/>


    </div>
  )
}

export default Home