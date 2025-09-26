'use client';
import React, { useRef, useEffect, useState } from 'react';

// Import Swiper
// import 'swiper/css';
// import 'swiper/css/navigation';
// import 'swiper/css/pagination';
// Import AOS
// import AOS from 'aos';
// import 'aos/dist/aos.css';
// import { useGSAP } from "@gsap/react";
// import gsap from "gsap";
import debounce from 'lodash/debounce';
import BannerSection from "./components/home/BannerSection";
import FeatureSection from "./components/home/FeatureSection";
import UnveilingSection from "./components/home/UnveilingSection";
import AboutusSection from "./components/home/AboutusSection";
import ServiceSection from "./components/home/ServiceSection";

import KvSection from "./components/home/KvSection";
import GameSection from "./components/home/GameSection";


import DigitalSection from './components/home/DigitalSection';
import FeatureSection2 from './components/home/FeatureSection2';




export default function Home() {

  return (
    <>
      {/* <div className="overscroll-y-auto"> */}
        <KvSection />
        <DigitalSection/>
        <GameSection />
        <FeatureSection2/>
        {/* <Test/> */}
        {/* Banner輪播 */}
      {/* </div> */}
      {/* <BannerSection /> */}
      {/* 特色遊戲 */}
      {/* <FeatureSection /> */}
      {/* 最新上線 */}
      {/* <UnveilingSection  /> */}
      {/* 關於我們 */}
      {/* <AboutusSection  /> */}
      {/* 專業服務 */}
      {/* <ServiceSection isMobile={isMobile}/> */}
    </>
  );
}
