import React, { useState, useEffect, useRef } from 'react';
import '../../styles/components/home/DigitalSection.scss';
import { AiOutlineGlobal } from 'react-icons/ai';
import { BsArrowDownCircle } from 'react-icons/bs';


export default function DigitalSection() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [cardLayout, setCardLayout] = useState(false);

    const baseRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // 視窗的高度
        const windowHeight = window.innerHeight;

        // swiper up
        const handleScroll = () => {
            // console.log(window.scrollY);
            if (window.scrollY > 60) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        // 卡片layout
        const handleLayout = () => {
            if (baseRef.current) {

                // 取得元素的尺寸和位置資訊
                const rect = baseRef.current.getBoundingClientRect();

                // 當元素的底部位置 (rect.bottom) <= 視窗高度時，表示滾動到最底部
                setCardLayout(rect.bottom + 200 <= windowHeight?true:false)
            }
        };

        // 監聽滾動事件
        window.addEventListener('scroll', handleScroll);
        window.addEventListener('scroll', handleLayout);

        // 清除事件監聽
        return () => {
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('scroll', handleLayout);
        };


    }, [isScrolled]);

    // useEffect(() => {
    //     const handleResize = () => setIsMobile(window.innerWidth < 769 ? true : false);

    //     window.addEventListener('resize', handleResize); // 監聽resize事件

    //     return () => window.removeEventListener('resize', handleResize); // 清除事件監聽
    // }, [isMobile]);


    return (
        <>
            <div className={`section digitalSection relative ${isScrolled ? 'scroll' : ''}`} id="digitalSection">
                <div className={`digitalSection_swipeup flex items-center absolute top-2 right-5 ${isScrolled ? 'hidden' : ''} `}>
                    <span>Swipe Up</span>
                    <BsArrowDownCircle className='ml-3' />
                </div>
                <div className="digitalSection_fluctuation grid gap-1 grid-cols-3">
                    <div className="digitalSection_fluctuation_wrap flex flex-col items-center">
                        <div className="digitalSection_fluctuation_title">整體波動</div>
                        <div className="digitalSection_fluctuation_subtitle">低</div>
                    </div>
                    {/* <div className="digitalSection_fluctuation_line"></div> */}
                    <div className="digitalSection_fluctuation_wrap flex flex-col items-center">
                        <div className="digitalSection_fluctuation_title">平轉波動</div>
                        <div className="digitalSection_fluctuation_subtitle">高</div>
                    </div>
                    {/* <div className="digitalSection_fluctuation_line"></div> */}
                    <div className="digitalSection_fluctuation_wrap flex flex-col items-center">
                        <div className="digitalSection_fluctuation_title">大獎波動</div>
                        <div className="digitalSection_fluctuation_subtitle">中</div>
                    </div>
                </div>
                <div className="digitalSection_fluctuation_direction mt-10 text-center">
                    <span className='block'>As a game changer in the mobile gaming industry, PG SOFT</span>
                    <span className='block'> has made a massive impact on the gaming world since its inception in 2015.</span>
                </div>
                <div className={`digitalSection_fluctuation_base`} ref={baseRef}>
                </div>
                {/* <AiOutlineGlobal className='digitalSection_fluctuation_global' /> */}
                <div className={`digitalSection_fluctuation_global ${cardLayout ? 'layout' : ''}`}>
                    <AiOutlineGlobal />
                </div>

                <div className={`digitalSection_fluctuation_cards ${cardLayout ? 'active' : ''}`}>
                    <div className="digitalSection_fluctuation_card"></div>
                    <div className="digitalSection_fluctuation_card"></div>
                    <div className="digitalSection_fluctuation_card"></div>
                </div>
            </div>
        </>
    );
}
