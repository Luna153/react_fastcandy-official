import React, { useEffect, useRef, useState } from 'react';
import '../../styles/components/home/FeatureSection2.scss';
import { BiSolidGame } from 'react-icons/bi';
import { PiDotOutlineDuotone } from 'react-icons/pi';

export default function FeatureSection2() {
    const [phonePos, setphonePos] = useState(0);

    // 手機遊戲滑動事件
    const handleClip = (index: number) => {
        let phoneY = index * (399);
        setphonePos(phoneY);
        setCurrentId(index);
    };
    const [currentId, setCurrentId] = useState(0);

    const gameData = [
        { id: 0, name: 'Bullbull', img: 'bullbull.png', alt: '圖片A' },
        { id: 1, name: 'Fastcandy', img: 'fastcandy.png', alt: '圖片B' },
        { id: 2, name: 'Mario', img: 'mario.png', alt: '圖片C' },
        { id: 3, name: 'Pushbars', img: 'pushbars.png', alt: '圖片D' },
        { id: 4, name: 'Iceland', img: 'iceland.png', alt: '圖片E' },
    ];

    const [infoBoxLayout, setInfoBoxLayout] = useState(false);
    const [isMobile, setIsMobile] = useState(false);

    const iconsRef = useRef<HTMLDivElement>(null); // scroll基準

    useEffect(() => {
        // 視窗的高度
        const windowHeight = window.innerHeight;

        // 卡片layout
        const handleLayout = () => {
            if (iconsRef.current) {
                // 取得元素的尺寸和位置資訊
                const rect = iconsRef.current.getBoundingClientRect();
                // 當元素的底部位置 (rect.bottom) <= 視窗高度時，表示滾動到最底部
                if (rect.bottom + 300 <= windowHeight) {
                    setInfoBoxLayout(true);
                } else {
                    setInfoBoxLayout(false);
                }
            }
        };


        // 監聽滾動事件
        window.addEventListener('scroll', handleLayout);

        // 清除事件監聽
        return () => {
            window.removeEventListener('scroll', handleLayout);
        };


    }, [infoBoxLayout]);


    return (
        <>
            <div className="section Feature2Section" id='featureSection'>
                <div className="Feature2Section_title text-center">OUR FEATURES</div>
                <div className="Feature2Section_subtitle mx-auto text-center">there is something for everybody. Our team has developed various features to cater to all types of gamers, ensuring a fun gaming experience for everyone.</div>
                {/* 遊戲ICON */}
                <div className={`Feature2Section_icons flex justify-center gap-8 mt-20 ${infoBoxLayout ? 'cover' : ''}`} ref={iconsRef}>
                    {gameData.map((game) => (
                        <div key={game.id} className='Feature2Section_icon flex flex-col items-center gap-5'>
                            <img src={`/type/card/${game.img}`} alt={game.alt} />
                            <span>{game.name}</span>
                        </div>
                    ))}
                </div>
                {/* 資訊內容(手機動畫) */}
                <div className={`Feature2Section_infoBox relative ${infoBoxLayout && !isMobile ? 'moveup' : ''}`}>
                    {/* Phone */}
                    <div className="Feature2Section_phone absolute">
                        <div className={`Feature2Section_phone_imgs flex flex-col`}>
                            {gameData.map((game) => (
                                <img key={game.id} src={`/type/phone/${game.img}`} alt={game.alt} style={{ transform: `translateY(-${phonePos}px)` }} />
                            ))}
                        </div>
                        <div className="Feature2Section_phone_bg"></div>
                    </div>
                    {/* Actor */}
                    <div className="Feature2Section_actor absolute">
                        <div className="Feature2Section_actor_imgs">
                            {gameData.map((game) => (
                                <img key={game.id} src={`/dd_actor/${game.img}`} alt={game.alt} className={`${game.id == currentId ? 'active' : 'hidden-right'}`} />
                            ))}
                        </div>
                    </div>
                    {/* Content */}
                    <div className="Feature2Section_content relative p-10 pt-25 flex flex-col gap-5">
                        {gameData.map((game) => (
                            <div key={game.id} className={`Feature2Section_item ${currentId == game.id ? 'active' : ''}`} onClick={() => { handleClip(game.id); }}>
                                <div className="flex items-center">
                                    <div>{game.name}</div>
                                    <div className="Feature2Section_item_icon ml-4">
                                        <img key={game.id} src={`/type/card/${game.img}`} alt={game.alt} />
                                    </div>
                                </div>
                                <div className={`Feature2Section_item_text p-2 flex  ${currentId == game.id ? '' : 'hidden'}`}>
                                    Free Game and Bonus features allows operators to freely customize the features based on different user levels. The two features can support single or multiple games simultaneously, as well as increasing or adding different users in batches. This can lower the cost of the operators’ marketing activities while also enabling them to develop marketing plans based on the latest market demand.
                                </div>
                            </div>
                        ))}

                    </div>
                </div>
                {/* 頁籤 */}
                <div className="Feature2Section_pagination flex gap-5 justify-center">
                    {gameData.map((game) => (
                        <div key={game.id} onClick={() => handleClip(game.id)}>
                            {
                                game.id == currentId ? (
                                    <BiSolidGame key={game.id} />
                                ) : (
                                    <PiDotOutlineDuotone key={game.id} />
                                )
                            }
                        </div>
                    ))}

                </div>

            </div>
        </>
    );
}
