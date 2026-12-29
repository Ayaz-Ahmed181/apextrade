import React from 'react';
import Hero from './Hero';
import LeftSection from './LeftSection';
import Universe from './Universe';
import RightSection from './RightSection';

function ProductsPage() {
  return ( 
    <>
      <Hero />
      
      {/* 1. Kite */}
      <LeftSection 
        imageURL="media/images/kite.png" 
        productName="Kite" 
        productDescription="Our ultra-fast flagship trading platform with streaming market data, advanced charts, an elegant UI, and more. Enjoy the Kite experience seamlessly on your Android and iOS devices." 
        tryDemo="/try-demo" 
        learnMore="/learn-more" 
        googlePlay="/google-play" 
        appStore="/app-store" 
      />
      <RightSection 
        imageURL="media/images/console.png" 
        productName="Console" 
        productDescription="The central dashboard for your ApexTrade account. Gain insights into your trades and investments with in-depth reports and visualisations." 
        learnMore="learn-more" 
        />
      {/* 2. Coin */}
      <LeftSection 
        imageURL="media/images/coin.png" 
        productName="Coin" 
        productDescription="Buy direct mutual funds online, commission-free, delivered directly to your Demat account. Enjoy the investment experience on your Android and iOS devices." 
        tryDemo="" 
        learnMore="" 
        
      />
      <RightSection 
        imageURL="media/images/kiteconnect.png" 
        productName="Kite Connect API" 
        productDescription="Build powerful trading platforms and experiences with our super simple HTTP/JSON APIs. If you are a startup, build your investment app and showcase it to our clientbase."
        learnMore='KiteConnect ' 
    
      />
      {/* 3. Varsity */}
      <LeftSection 
        imageURL="media/images/varsity.png" 
        productName="Varsity" 
        productDescription="An easy to grasp, collection of stock market lessons with in-depth coverage and illustrations. Content is broken down into bite-size cards to help you learn on the go." 
        tryDemo="" 
        learnMore="" 
        googlePlay="/google-play" 
        appStore="/app-store" 
      />
      <p className="text-center fs-6">
        Want to know more about our technology stack? Check out the ApexTrade.tech blog.
      </p>
      <Universe />
    </>
  );
}

export default ProductsPage;