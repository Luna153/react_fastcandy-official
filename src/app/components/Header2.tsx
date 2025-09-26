'use client';
import React, { useRef, useState, useEffect } from 'react';
import '../styles/components/Header2.scss';
import { AiOutlineMenu } from 'react-icons/ai';



export default function Header2() {
    const [isScrolled, setIsScrolled] = useState(false);


    useEffect(() => {

        const handleScroll = () => {
            // 偵測滾動位置, 當滾動超過??px時
            if (window.scrollY > 60) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);// 監聽滾動事件

        // 清除事件監聽
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };

    }, [isScrolled]);

    // 區塊data
    const sectionData=[
        {id:1,name:'digitalSection'},
        {id:2,name:'gameSection'},
        {id:3,name:'featureSection'},
    ]
    // 滑動區塊事件
    const handleClick = (section:string) => {
        const targetSection = document.getElementById(section);
        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    };

    return (
        <>
            <div className="header">
                <div className={`header_scroll flex items-center justify-between w-full ${isScrolled ? 'active' : ''}`}>
                    <div className="header_scroll_logo" onClick={()=>handleClick('kvSection')}>
                        <img src="/dd_logo.png" alt="dd_logo" />
                    </div>
                    <div className="flex items-center">
                        <div className="header_scroll_tabs grid gap-5 grid-cols-3">
                            {sectionData.map((section)=>(
                                <div key={section.id} className="header_scroll_tab flex justify-center p-2" onClick={()=>handleClick(section.name)}>{section.id}</div>
                            ))}
                        </div>
                        <div className="header_scroll_hambutton ml-10 ">
                            <AiOutlineMenu />
                        </div>
                    </div>

                </div>
            </div>
        </>
    );
}
