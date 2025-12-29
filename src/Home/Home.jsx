import React from 'react'
import Navbar from "../Components/navbar";
import Hero from '../Components/hero';
import Card from '../Components/card';
import Footer from '../Components/footer';


const Home = () => {
  return (
   <>
 
    <Navbar/> 
    <Hero/>
    <Card
        image="\images\blabla.jpg"
        title="Sweatshirt for men"
        description="Trillion Half Zipper Solid Sweatshirt"
        buttonText="Buy Now"
  />
  <Card
        image=""
        title="Full Sleeve for men"
        description="Comfortable and Stylish"
        buttonText="Buy Now"
  />
  <Card
        image=""
        title="Hoodie for men"
        description="Warm and Trendy Hoodie"
        buttonText="Buy Now"
  />
  <Card
        image=""
        title="Hoodie for men"
        description="Warm and Trendy Hoodie"
        buttonText="Buy Now"
  />
  <Card
        image=""
        title="Hoodie for men"
        description="Warm and Trendy Hoodie"
        buttonText="Buy Now"
  />
  <Footer />
     
    </>
  )
}

export default Home