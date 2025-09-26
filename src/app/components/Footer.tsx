'use client';
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
// Style
import '../styles/components/Footer.scss';
// fontAwesome
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEnvelope, faUpLong } from '@fortawesome/free-solid-svg-icons';
import { faSquareFacebook, faYoutube } from '@fortawesome/free-brands-svg-icons';
import { FaArrowUp } from 'react-icons/fa';
import { AiOutlineYoutube } from 'react-icons/ai';
import { AiOutlineFacebook } from 'react-icons/ai';
import { HiOutlineMail } from 'react-icons/hi';

// i18n
import { useTranslation } from 'react-i18next';

import { headerData, langData, aboutGameData } from '../data/gameData';



export default function Footer() {
    const { t, i18n } = useTranslation();
    const router = useRouter();
    const followData = [ // followUs 
        { icon: <AiOutlineYoutube />, name: 'Youtube', href: '#' },
        { icon: faSquareFacebook, name: 'Facebook', href: '#' },
        { icon: faEnvelope, name: 'E-mail', href: '#' },
    ];

    // 滑動區塊事件
    const handleClick = (section: string) => {
        const targetSection = document.getElementById(section);
        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    };

    const [lang, setLang] = useState(i18n.language); // 語系狀態
    const [isMobile, setIsMobile] = useState(false);


    const switchLanguage = (lang: string) => { // i18next變更語系
        i18n.changeLanguage(lang); // 不改網址:更改語系
        setLang(lang);  // 改變語系狀態
    };

    const handleNavigate = ((path: string) => { //跳轉頁面
        router.push(path, { scroll: false });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    useEffect(() => {  // 語系改變時, 同步狀態
        switchLanguage(i18n.language);
    }, [i18n.language]);


    useEffect(() => {
        const handleResize = () => {
            // console.log(window.innerWidth)
            if (window.innerWidth < 1500) {
                // window.location.reload();
                // console.log(isMobile)
                setIsMobile(true);
            } else {
                setIsMobile(false);
            }
        };

        // 監聽resize事件
        window.addEventListener('resize', handleResize);

        // 清除事件監聽
        return () => {
            window.removeEventListener('resize', handleResize);
        };

    }, [window.innerWidth]);

    return (
        <>
            <div className='footer d-flex flex-column'>
                <div className="footer_info">
                    <div className="footer_grid">
                        <div className="footer_intro">
                            <div className="footer_intro_logo"></div>
                            <div className="footer_intro_text">HTML5遊戲軟件開發商</div>
                            <div className="footer_intro_text">主要打造市場最頂級的娛樂產品</div>
                        </div>
                        <div className="aboutGame">
                            <div className="aboutGame_title">{t('header.aboutGame')}</div>
                            <div className={`aboutGame_content grid grid-flow-col grid-rows-5 `}>
                                {aboutGameData.map(i => (
                                    <div
                                        key={i.gameId}
                                        className="aboutGame_content_link">
                                        {i.name}
                                    </div>
                                ))}
                            </div>
                        </div>
                        {/* <div className="aboutDD">
                            <div className="aboutDD_title">{t('header.aboutDD')}</div>
                            <div className="aboutDD_content">
                                {headerData.map(i =>
                                    i.name != 'type' ?
                                        (
                                            <Link
                                                href={`/#section-${i.name}`}
                                                key={i.headerId}
                                                className="aboutDD_content_link">
                                                {t(`header.${i.name}`)}
                                            </Link>
                                        ) : (
                                            <div
                                                onClick={() => handleNavigate(`/type/?type=0`)}
                                                key={i.headerId}
                                                className="aboutDD_content_link"
                                            >
                                                {t(`header.type`)}</div>
                                        )
                                )}
                            </div>
                        </div> */}

                        {/* <div className="followUs">
                            <div className="followUs_title">Follow Us</div>
                            <div className="followUs_content">

                                <div className="followUs_content_link">
                                    <AiOutlineYoutube />
                                    <div>Youtube</div>
                                </div>
                                <div className="followUs_content_link">
                                    <AiOutlineFacebook />
                                    <div>Facebook</div>
                                </div>
                                <div className="followUs_content_link">
                                    <HiOutlineMail />
                                    <div>E-mail</div>
                                </div>

                            </div>
                        </div> */}
                        {/* 多語 */}
                        {/* <div className="footer_lang">
                            {langData.map(i => (
                                <div
                                    className={`lang_btn ${i.lang == lang ? 'active' : ''}`}
                                    key={i.lang}
                                    onClick={() => switchLanguage(i.lang)}>
                                    {i.footer}
                                </div>

                            ))}
                            <div className="footer_warn footer_warn_table">
                                <img src={i18n.language == 'en' ? "/18warn_en.png" : "/18warn.png"} alt="18warn" />
                            </div>
                        </div> */}
                        {/* 限制級 */}
                        {/* <div className="footer_warn footer_warn_mobile">
                            <img src={i18n.language == 'en' ? "/18warn_en.png" : "/18warn.png"} alt="18warn" />
                        </div> */}
                    </div>
                </div>
                <div className="footer_cc">
                    <div className="footer_cc_text">
                        <span>© 2025 DD. ALL RIGHTS RESERVED</span>
                    </div>
                    <div className="footer_cc_button" onClick={()=>handleClick('kvSection')}>
                        <div className="flex items-center">
                            <FaArrowUp className='mr-2' />
                            <span>TO TOP</span>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
