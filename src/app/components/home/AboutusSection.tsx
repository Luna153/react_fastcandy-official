import React, { useRef, useEffect } from 'react';

// Swiper

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
// Component
import SectionTitle from "../../components/SectionTitle";
// Style
import '../../styles/components/home/AboutusSection.scss';

// Data
import { gameData } from "../../data/gameData";
import { langData } from "../../data/gameData";
// i18n
import { useTranslation } from 'react-i18next';
import { random } from 'lodash';

export default function AboutusSection() {
    const { t } = useTranslation();

    const gameNum1Ref = useRef<HTMLDivElement>(null); // 遊戲
    const gameNum2Ref = useRef<HTMLDivElement>(null); // 語言
    const gameNum3Ref = useRef<HTMLDivElement>(null); // 多語平台

    const bgRef = useRef<HTMLDivElement>(null); // 背景
    const decoboxRef = useRef<HTMLDivElement>(null); // 背景
    const starRef_1 = useRef<HTMLDivElement>(null); // star-1
    const starRef_2 = useRef<HTMLDivElement>(null); // star-2






    return (
        <>
            <div className="section section_aboutus" id="section-aboutus">
                <div className="section_aboutus_bg" ref={bgRef}>
                    <img src="/aboutUs/bg.png" alt="bg" />
                    {/* <img src="/aboutUs/ribbons.png" alt="ribbons_bg" /> */}
                    <div className="decobox" ref={decoboxRef}>
                        <div className="decobox_ribbon"></div>
                        <div className="decobox_ribbon"></div>
                        <div className="decobox_ribbon"></div>
                        <div className="decobox_star" ref={starRef_1}></div>
                        <div className="decobox_coin"></div>
                        <div className="decobox_diamond"></div>
                        <div className="decobox_coin"></div>
                        <div className="decobox_diamond"></div>
                        <div className="decobox_star" ref={starRef_2}></div>
                        <div className="decobox_brick"></div>
                    </div>
                </div>
                <SectionTitle title={t('aboutus.title')} fullTitle='ABOUT US' subtitle_1={t('aboutus.subtitle_1')} subtitle_2={t('aboutus.subtitle_2')}></SectionTitle>
                <div className="aboutus" data-aos="zoom-in">
                    <div className="aboutus_card">
                        <div className="aboutus_card_title" ref={gameNum1Ref}></div>
                        <div className="aboutus_card_info">{t('aboutus.game')}</div>
                    </div>
                    <div className="aboutus_card">
                        <div className="aboutus_card_title" ref={gameNum2Ref}></div>
                        <div className="aboutus_card_info">{t('aboutus.lang')}</div>
                    </div>
                    <div className="aboutus_card">
                        <div className="aboutus_card_title" ref={gameNum3Ref}></div>
                        <div className="aboutus_card_info">{t('aboutus.support')}</div>
                    </div>
                </div>
            </div >
        </>
    );
}
