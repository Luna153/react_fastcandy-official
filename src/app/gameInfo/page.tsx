// 'use client';
// import React, { Suspense } from 'react';
// import GameInfo from './GameInfo';

// export default function GameInfoPage() {
//     return (
//         <>
//             <Suspense fallback={<div>Loading game info...</div>}>
//                 <GameInfo />
//             </Suspense>
//         </>
//     );
// }
'use client';
/* eslint-disable-next-line @next/next/no-img-element */
import React from 'react';
import Link from 'next/link';
import '../styles/pages/gameInfo.scss';
import { faArrowLeft, faRobot } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAndroid, faApple, faHtml5, faWindows } from "@fortawesome/free-brands-svg-icons";
import { useSearchParams } from 'next/navigation';
import { gameData } from '../data/gameData';

// i18n
import { useTranslation } from 'react-i18next';
const version = process.env.NEXT_PUBLIC_BUILD_VERSION;

export default function GameInfo() {
    const { t } = useTranslation();
    const searchParams = useSearchParams();
    const id = searchParams.get('id');

    return (
        <>
            <div className="section_info">
                <img className="section_info_bg" src={gameData[Number(id) - 1].detail.bgUrl}></img>
                <div className="wrap__inner">
                    <div className="section_info_mask"></div>
                    <img className="section_info_actor" src={gameData[Number(id) - 1].detail.actorUrl} alt={gameData[Number(id) - 1].title} />
                    <Link href={'/type/?type'} scroll={false} className='back_link d-flex align-items-center'>
                        <FontAwesomeIcon icon={faArrowLeft} />
                        <span>{t(`gameInfo.allGame`)}</span>
                    </Link>
                    <div className="rule">
                        <div className="rule_card d-flex flex-column ">
                            <div className="rule_card_bg"></div>
                            <div className="icon"></div>
                            <div className="rule_card_title">{t(gameData[Number(id) - 1].title)}</div>
                            <div className="rule_card_subtitle">{gameData[Number(id) - 1].title_en}</div>
                            <div className="rule_card_content">{t(gameData[Number(id) - 1].info.description)}</div>

                            <div className="data d-flex justify-content-center">
                                <div className="data_card d-flex flex-column">
                                    <div className="data_card_title">{t(`gameInfo.volatility`)}</div>
                                    <div className="data_card_info">{t(gameData[Number(id) - 1].info.risk)}</div>
                                </div>
                                <div className="data_card d-flex flex-column">
                                    <div className="data_card_title">{t(`gameInfo.rate`)}</div>
                                    <div className="data_card_info">{gameData[Number(id) - 1].info.rtp}</div>
                                </div>
                                <div className="data_card d-flex flex-column">
                                    <div className="data_card_title">{t(`gameInfo.win`)}</div>
                                    <div className="data_card_info">{gameData[Number(id) - 1].info.max}</div>
                                </div>
                            </div>

                            <div className="rule_card_button">
                                <span>{t(`gameInfo.demo`)} ({t(`gameInfo.stay`)})</span>
                                <div className="icon"></div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>

            <div className="section_support">
                <div className="wrap__inner d-flex align-items-center justify-content-center">
                    <div className="support_card">
                        <div className="support_card_bg"></div>
                        <div className="support_card_title mt-0">{t(`gameInfo.type`)}</div>
                        <div className="support_card_content">{t(gameData[Number(id) - 1].detail.card_type)}
                        </div>
                        <div className="support_card_title">{t(`gameInfo.mechanism`)}</div>
                        <div className="support_card_content">{t(gameData[Number(id) - 1].info.mechanics)}</div>
                        <div className="support_card_title">{t(`gameInfo.supportSystem`)}</div>
                        <div className="support_card_content d-flex flex-wrap">
                            <div className="type_block">
                                <FontAwesomeIcon icon={faAndroid} />
                                <span>Android</span>
                            </div>
                            <div className="type_block">
                                <FontAwesomeIcon icon={faHtml5} />
                                <span>HTML5</span>
                            </div>
                            <div className="type_block">
                                <FontAwesomeIcon icon={faRobot} />
                                <span>Mac OS</span>
                            </div>
                            <div className="type_block">
                                <FontAwesomeIcon icon={faApple} />
                                <span>iOS</span>
                            </div>
                            <div className="type_block">
                                <FontAwesomeIcon icon={faWindows} />
                                <span>Windows</span>
                            </div>
                        </div>
                        <div className="support_card_title">{t(`gameInfo.supportLanguage`)}</div>
                        <div className="support_card_content">{t(`gameInfo.language`)}</div>
                    </div>
                    <div className="section_support_image">
                        <img src={`${t(gameData[Number(id) - 1].detail.phoneUrl)}?v=${version}`} alt="" />
                    </div>
                </div>
            </div>
        </>
    );
}

