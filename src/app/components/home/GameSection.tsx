import React, { useRef } from 'react';
import '../../styles/components/home/GameSection.scss';
import { FaArrowRight } from 'react-icons/fa';
import { FaArrowRightLong } from 'react-icons/fa6';
import { FaCandyCane } from 'react-icons/fa';
import { LuCandy } from 'react-icons/lu';
import { LuCandyCane } from 'react-icons/lu';
// GSAP
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import { useGSAP } from '@gsap/react';

export default function GameSection() {

    const sectionRef = useRef<HTMLDivElement>(null);
    const decoRef = useRef<HTMLDivElement>(null);

    // useGSAP(() => {
    //     gsap.registerPlugin(ScrollTrigger);

    //     gsap.to('.candy', {
    //         x:200,
    //         // rotation: 360,
    //         ease: 'none',
    //         stagger: 0.1,
    //         scrollTrigger: {
    //             trigger: sectionRef.current,
    //             start: 'top top',
    //             end: 'bottom top',
    //             // end: '+=100%',
    //             scrub: true,
    //             pin: true,
    //             markers: true,
    //         },
    //     });
    // }, { scope: sectionRef });

    return (
        <>
            <div className="section gameSection t-black-100" ref={sectionRef} id="gameSection">
                <div className="gameSection_text">
                    <div className="gameSection_title">極速糖果</div>
                    <div className="gameSection_desc">在七彩糖果樂園中，您可以開啟極速模式去體驗combo的暴力美學，這是一款平轉爆分的遊戲，在玩家平轉體驗上我們花了很多心思設計，讓我們一起踏入糖果的combo之旅。</div>
                </div>
                <div className="gameSection_carousel">
                    <div className="gameSection_cards mt-10 mx-auto">
                        <div className="gameSection_card"></div>
                        <div className="gameSection_card"></div>
                        <div className="gameSection_card"></div>
                        <div className="gameSection_card"></div>
                        <div className="gameSection_card"></div>
                    </div>
                    <div aria-hidden className="gameSection_cards mt-10 mx-auto">
                        <div className="gameSection_card"></div>
                        <div className="gameSection_card"></div>
                        <div className="gameSection_card"></div>
                        <div className="gameSection_card"></div>
                        <div className="gameSection_card"></div>
                    </div>
                </div>

                {/* <div className="gameSection_deco relative" ref={decoRef}>
                    <FaCandyCane size={100} className='candy' />
                    <LuCandy size={100} className='candy' />
                    <LuCandyCane size={100} className='candy' />
                </div> */}

                <div className="gameSection_button barlow-700 t-orange-100">
                    <div className="flex items-center">
                        立即試玩
                        <FaArrowRightLong className='ml-2' />
                    </div>
                </div>

                {/* <div className="gameSection_button barlow-700 t-orange-100">更多遊戲</div> */}
            </div>
        </>
    );
}
