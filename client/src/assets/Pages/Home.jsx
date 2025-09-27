import React from 'react'
import Hero from '../Component/Hero'
import FeaturedDestination from '../Component/FeaturedDestination'
import ExclusiveOffers from '../Component/ExclusiveOffers'
import Testimonal from '../Component/Testimonal'
import NewsLetter from '../Component/NewsLetter'

const Home = () => {
  return (
    <>
      <Hero/>
      <FeaturedDestination />
      <ExclusiveOffers/>
      <Testimonal/>
      <NewsLetter/>
    </>
  )
}

export default Home