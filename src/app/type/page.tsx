// 'use client';
// import React, { Suspense } from 'react';
// import Type from './Type';
// import '../styles/pages/type.scss';

// export default function TypePage() {
//     return (
//         <>
//             <Suspense fallback={<div>Loading game info...</div>}>
//                 <Type />
//             </Suspense>
//         </>
//     );
// }
'use client';
import { useState, useEffect, useMemo, memo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
// Style
import '../styles/pages/type.scss';

import SectionTitle from "../components/SectionTitle";
// Data
import { gameData } from '../data/gameData';
import { typeData } from '../data/gameData';

// i18n
import { useTranslation } from 'react-i18next';
const version = process.env.NEXT_PUBLIC_BUILD_VERSION;


export default function Type() {
    const { t } = useTranslation();
    const router = useRouter();

    const handleNavigate = ((path: string) => { // 跳轉頁面: Tt -> id 
        // router.push(path);
        router.push(path, { scroll: false });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // 獲取query
    const searchParams = useSearchParams();
    const type = searchParams.get('type');

    const [loading, setloading] = useState(false);
    const [activeState, setActiveState] = useState<number>(Number(searchParams.get('type') ?? 0));


    // 篩選符合遊戲類別
    const filterProducts = useMemo(() => {
        return [...gameData]
            .filter((product) => {
                return (product.typeId == (activeState) || activeState == 0);
            });
    }, [activeState]);

    useEffect(() => {
        setloading(true);
    }, []);
    useEffect(() => {
        setActiveState(Number(type));
    }, [type]);
    return (
        <>
            <div className="section_intro wrap__inner">
                <div
                    className={`intro d-flex flex-column justify-content-start align-items-center ${loading ? "fade-in-up" : ""} `}
                >
                    <SectionTitle title={t(`type.title`)} fullTitle='PRODUCTS'></SectionTitle>

                    {/* 遊戲類別 */}
                    <div className="section_tabs">
                        {
                            typeData.map(i => (
                                <button
                                    key={i.typeId}
                                    className={`section_tab ${i.typeId == activeState ? "active" : ""}`}
                                    onClick={() => {
                                        handleNavigate(`/type?type=${i.typeId}`); // 切換路由
                                        setActiveState(i.typeId); // 設定要顯示的 遊戲分類id
                                    }}
                                >
                                    {t(`header.typeDropdown.${i.typeName}`)}
                                </button>
                            ))
                        }
                    </div>

                    {/* 產生列表 */}
                    <div className="section_intro_cards">
                        {filterProducts.map((product) => (
                            // 卡片樣式
                            <div role="button" key={product.id} className="section_intro_card"
                                onClick={
                                    () => handleNavigate(`/gameInfo?id=${product.id}`)
                                }>
                                <div className="card">
                                    <div className="card-board">
                                        <div className="card-face card-front">
                                            <img src={`${t(product.listIcon)}?v=${version}`} className="" alt={product.title} />
                                        </div>

                                        <div className="card-face card-back gradient_shadow d-flex flex-column">
                                            <span className="card_hint">{t(`gameInfo.detail`)}→</span>
                                            <span className="card_title">{t(product.title)}</span>
                                            <span className="card_data">{t(product.type)}</span>
                                            <div className="flex-1"></div>
                                            <div className="d-flex w-100 galleryData text-center">
                                                <div className="galleryData_card d-flex flex-column">
                                                    <span className="galleryData_card_title">{t(`gameInfo.volatility`)}</span>
                                                    <span className="galleryData_card_info" >{t(product.info.risk)}</span>
                                                </div>
                                                <div className="galleryData_card_line"></div>
                                                <div className="galleryData_card d-flex flex-column">
                                                    <span className="galleryData_card_title">{t(`gameInfo.rate`)}</span>
                                                    <span className="galleryData_card_info" >{product.info.rtp}</span>
                                                </div>
                                                <div className="galleryData_card_line"></div>
                                                <div className="galleryData_card d-flex flex-column">
                                                    <span className="galleryData_card_title">{t(`gameInfo.win`)}</span>
                                                    <span className="galleryData_card_info" >{product.info.max}</span>
                                                </div>
                                            </div>
                                            <div className="w-100 card_button d-flex align-items-center justify-content-center">
                                                <span>{t(`gameInfo.demo`)} ({t(`gameInfo.stay`)})</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                </div>
            </div>
        </>
    );
}


