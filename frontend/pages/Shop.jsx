import React from 'react'
import Hero from '../src/components/Hero/Hero'
import Popular from '../src/components/Popular/Popular'
import Offers from '../src/components/offers/Offers'
import NewCollections from '../src/components/newCollections/NewCollections'
import NewsLetter from '../src/components/NewsLetter/NewsLetter'

const Shop = () => {
  return (
    <div>
      <Hero/>
      <Popular/>
      <Offers/>
      <NewCollections/>
      <NewsLetter/>
    </div>
  )
}

export default Shop
