"use client";
/* eslint-disable @next/next/no-img-element */


// 註解先不刪 gsap動畫暫時關閉: 用data引入方式導致最後一張才有動畫
import React, { useRef, useMemo } from "react";

// Style
import '../../styles/components/home/BannerSection.scss';
// Swiper
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Mousewheel, Keyboard } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
// data
import { bannerData } from '../../data/gameData';
// i18n
import { useTranslation } from 'react-i18next';


export default function BannerSection() {
    const { t, i18n } = useTranslation();

    const boxRef = useRef<HTMLDivElement>(null); // resize重新計算元素位置
    const bgRef = useRef<HTMLImageElement>(null);
    const actorRef = useRef<HTMLImageElement>(null);
    const iframeRef = useRef<HTMLIFrameElement>(null);

    const titleRef = useRef<HTMLDivElement>(null);
    const subtitleRef = useRef<HTMLDivElement>(null);

    const processedData = useMemo(() => {
        return bannerData.map((item) => ({
            ...item,
        }));
    }, []);


    return (
        <>
            <div className="section_banner" id='banner'>
                <Swiper
                    modules={[Navigation, Pagination, Mousewheel, Keyboard]}
                    // grabCursor={true}
                    resistanceRatio={0}
                    pagination={{
                        clickable: true,
                    }}
                    loop={true}
                    navigation={true}
                    className="banner_swiper">
                    {processedData.map((item) => {
                        return (
                            <SwiperSlide key={item.id}>
                                <div className="banner" ref={boxRef}>
                                    <div className="banner_bg">
                                        <img
                                            src={item.bgUrl}
                                            alt={item.bgAlt}
                                            ref={bgRef}
                                        />
                                    </div>
                                    <div className="banner_mask"></div>

                                    <img
                                        src={item.actorUrl}
                                        alt={item.actorAlt}
                                        ref={actorRef}
                                        className="banner_actor"
                                    />
                                    <div className={` d-flex flex-column banner_text glowSans-700 ${i18n.language == 'en' ? "en" : ""}`} >
                                        {/* banner_title text-left */}
                                        <div ref={titleRef} className="banner_title">
                                            <span>{t(item.title_1)}</span>
                                            <span>{t(item.title_2)}</span>
                                        </div>
                                        {/* banner_subtitle */}
                                        <div ref={subtitleRef} className="banner_subtitle">{t(item.subtitle)}</div>
                                    </div>
                                </div>
                                <iframe src={item.videoUrl} ref={iframeRef} className="banner_iframe" allow="encrypted-media" ></iframe>
                            </SwiperSlide>
                        );
                    }
                    )}
                </Swiper>
            </div>
        </>
    );
}
