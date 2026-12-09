import React from 'react'
import Story from '../components/story'
import Stats from '../components/stats'
import Team from '../components/team'
import Delivery from '../components/delivery'

const page = () => {
  return (
    <section className='mt-20'>
      <div className="container">
        <Story/>
        <Stats/>
        <Team/>
        <Delivery/>
      </div>
    </section>
  )
}

export default page