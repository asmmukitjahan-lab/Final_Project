import React from 'react'
import Hero from './components/Hero'
import Sales from './sections/sales'
import Category from './sections/categories'
import Music from './sections/music'
import ExploreProducts from './sections/exploreproducts'
import Featured from './featured/featured'
import Delivery from './components/delivery'
import Products from './sections/products'

const page = () => {
  return (
    <div>
      <Hero/>
      <Sales/>
      <Category/>
      <Products/>
      <Music/>
      <ExploreProducts/>
      <Featured/>
      <Delivery/>
    </div>
  )
}

export default page;