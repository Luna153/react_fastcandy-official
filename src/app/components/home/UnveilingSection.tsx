/* eslint-disable-next-line @next/next/no-img-element */
import React, { useEffect, useState } from 'react';
// Component
import SectionTitle from "../../components/SectionTitle";

// Style
import '../../styles/components/home/UnveilingSection.scss';
// i18n
import { useTranslation } from 'react-i18next';

const version = process.env.NEXT_PUBLIC_BUILD_VERSION;

import { newGameDescript } from '../../data/gameData';


export default function UnveilingSection() {
    const { t, i18n } = useTranslation();

    const icons = [
        `/unveiling/icon/whale.png?v=${version}`,
        `/unveiling/icon/owl.png?v=${version}`,
        `/unveiling/icon/bear.png?v=${version}`,
        `/unveiling/icon/penguin.png?v=${version}`,
        `/unveiling/icon/walrus.png?v=${version}`,
        `/unveiling/icon/wolf.png?v=${version}`,
        `/unveiling/icon/scatter.png?v=${version}`,
    ];
    // 將圖片複製一次以達成無縫滾動
    const allImages = [...icons, ...icons];
    const [isClient, setIsClient] = useState(false);
    const [items, setItems] = useState(icons);

    useEffect(() => {
        const interval = setInterval(() => {
            setItems((prev) => {
                // 把最後一張移到最前面
                const last = prev[prev.length - 1];
                return [last, ...prev.slice(0, prev.length - 1)];
            });
        }, 2000); // 每 2 秒右移一張

        return () => clearInterval(interval);
    }, []);
    useEffect(() => {
        // 確保只在瀏覽器端跑動畫 DOM
        setIsClient(true);
    }, []);
    return (
        <>
            <div className="section section_unveiling" >
                <SectionTitle title={t('unveiling.title')} fullTitle='GRAND UNVEILING'></SectionTitle>
                <div className="unveiling position-relative">
                    <div className={`unveiling_bg position-absolute ${i18n.language == 'en' ? 'en' : ''}`}></div>
                    {/* <div className={`unveiling_bg position-absolute`}></div> */}
                    <div className={`unveiling_text text-white cacus-400 position-absolute`}>
                        {/* <span>{t('unveiling.content')}</span> */}
                        <span>{t(newGameDescript)}</span>
                    </div>
                    {isClient && (
                        <div className="unveiling_box flex flex-column position-absolute">
                            <div className="unveiling_box_row flex ">
                                {allImages.map((n, i) => { return <img key={i} src={n} alt="" className="tright" />; })}
                            </div>

                            <div className="unveiling_box_row flex ">
                                {allImages.map((n, i) => { return <img key={i} src={n} alt="" className="tleft" />; })}
                            </div>

                            <div className="unveiling_box_row flex ">
                                {allImages.map((n, i) => { return <img key={i} src={n} alt="" className="tright" />; })}
                            </div>
                        </div>

                    )
                    }

                    <div className="unveiling_actor unveiling_actor-1 position-absolute">
                    </div>
                    <div className="unveiling_actor unveiling_actor-2 position-absolute">
                    </div>
                </div>
            </div >
        </>
    );
}
