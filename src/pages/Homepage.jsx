import React from 'react'
import Herocarousal from '../components/Hero/Herocarousal'
import Bestseller from '../components/bestseller/Bestseller'
import Categories from '../components/categories/Categories'
import Instavideos from '../components/instagram/Instagramvideos'
import Halfsleeves from '../components/fullsleeves/Fullsleeve'

const Homepage = () => {
  return (
    <div className=''>
      <Herocarousal />
      <Bestseller />
      <Categories />
      <Halfsleeves />
    </div >
  )
}

export default Homepage