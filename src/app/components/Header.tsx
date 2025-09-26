'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
// fontAwesome
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCaretDown, faMagnifyingGlass, faXmark, faBars } from '@fortawesome/free-solid-svg-icons';
// tailwind
import { Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react';
// Style
import '../styles/components/Header.scss';
// Data
import { langData } from "../data/gameData";
import { typeData } from '../data/gameData';
import { headerData } from '../data/gameData';
import { gameData } from '../data/gameData';
import { showSearchId } from '../data/gameData';

// i18n
import { useTranslation } from 'react-i18next';


export default function Header() {
    const { t, i18n } = useTranslation();
    const router = useRouter(); //跳轉頁面

    const [langBtn, setLangBtn] = useState(false); // 多語系開關
    const [isHeaderScroll, setIsHeaderScroll] = useState(true); // header是否收合
    const [tableSearch, setTableSearch] = useState(false); // 大版搜尋
    const [mobileSearch, setMobileSearch] = useState(false); // 手機版搜尋
    const [mobileMenu, setMobileMenu] = useState(false); // 手機版菜單開關
    const [lang, setLang] = useState(i18n.language); // 目前語系
    const [prodActive, setProdActive] = useState(false); // 產品介紹菜單開關
    const [keyword, setKeyword] = useState(""); // 搜尋關鍵字



    const [windowWidth, setWindowWidth] = useState<number | null>(null);
    const tableInputRef = useRef<HTMLInputElement>(null); // 大版搜尋
    const mobileInputRef = useRef<HTMLInputElement>(null); // 小版搜尋
    const minMenuListRef = useRef<HTMLDivElement>(null); // 手機版菜單Item
    const minMenuDropdownRef = useRef<HTMLDivElement>(null); // 手機版下拉選單
    const tableDropdownRef = useRef<HTMLDivElement>(null); // 大版搜尋下拉選單
    const mobileDropdownRef = useRef<HTMLDivElement>(null); // 小版搜尋下拉選單
    const mobileMenuRef = useRef<HTMLDivElement>(null); // 手機版菜單
    const langBtnRef = useRef<HTMLDivElement>(null); // 語系按鈕
    const searchBtnRef = useRef<HTMLDivElement>(null); // 搜尋按鈕




    const handleNavigate = ((path: string) => { // 跳轉頁面
        router.push(path, { scroll: false });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    const switchLanguage = (lang: string) => { // i18next變更語系
        i18n.changeLanguage(lang); // 不改網址:更改語系
        setLang(lang);  // 改變語系狀態
    };
    const getLang = (type: string) => { // 取得語系名稱
        const object = langData.find(i => i.lang == lang);
        return type == 'header' ? object?.header : object?.footer;
    };
    const handleScroll = () => { // 滾動到top:0的位置
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    const filterGame = () => { // 關鍵字='' 回傳預設顯示遊戲, 否則回傳(大標及小標)符合關鍵字(keyword)的遊戲物件
        const data = keyword.trim() == '' ? gameData.filter(i => showSearchId.includes(i.id)) : gameData.filter(i => t(i.title).toLowerCase().includes(keyword.toLowerCase()) || t(i.title_en).toLowerCase().includes(keyword.toLowerCase()));
        return data;
    };



    useEffect(() => { // 語系改變時, 同步狀態
        switchLanguage(i18n.language);
    }, [i18n.language]);
    useEffect(() => { // 搜尋
        filterGame();
    }, [keyword]);
    useEffect(() => { // 視窗滾動判斷header開合
        let lastScrollY = window.scrollY;

        const handleScroll = () => {
            const currentScrollY = window.scrollY;

            if (lastScrollY != 0 && currentScrollY > lastScrollY && currentScrollY > 100) {
                // 向下滾動且離頂部超過 100px → 收合
                setIsHeaderScroll(false);
            } else if (currentScrollY < lastScrollY) {
                // 向上滾動 → 展開
                setIsHeaderScroll(true);
            }

            lastScrollY = currentScrollY;
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);
    useEffect(() => { // 打開手機版菜單或手機版搜尋時，主頁面無法scroll
        if (mobileSearch || mobileMenu) { document.body.style.overflow = 'hidden'; }
        else { document.body.style.overflow = 'auto'; }
    }, [mobileSearch, mobileMenu]);
    useEffect(() => { // 視窗X軸改變斷點時，將input初始化
        const handleResize = () => {
            const currentWidth = window.innerWidth;
            // 初始化時直接設寬度
            if (windowWidth === null) {
                setWindowWidth(currentWidth);
                return;
            }

            const wasAbove = windowWidth > 1440;
            const isAbove = currentWidth > 1440;

            if (wasAbove !== isAbove) { // 寬度跨過 1440：清空輸入框
                setTableSearch(false);
                setMobileSearch(false);
            }

            setWindowWidth(currentWidth);
            setMobileMenu(false); // 關閉手機板菜單
        };

        // 初始也執行一次
        handleResize();

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, [windowWidth]);
    useEffect(() => { // 偵測選單開啟時, 點擊其他地方會關閉
        function handleClickOutside(event: MouseEvent) {
            if (langBtnRef.current && !langBtnRef.current.contains(event.target as Node)) {
                setLangBtn(false);// 關閉選單
            } else if (searchBtnRef.current && !searchBtnRef.current.contains(event.target as Node)) {
                setTableSearch(false);
                setMobileSearch(false);
            }
        }

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);



    return (
        <>
            {/* 大版 */}
            <div className={`header ${isHeaderScroll ? '' : 'isScroll'}`}>
                <div className="wrap__inner section_header d-flex align-items-center justify-content-between">
                    <Link href={'/'} scroll={false} onClick={handleScroll} className='header_logo'></Link>
                    <div className="header_nav">
                        <div className="nav">
                            {
                                headerData.map(i => i.name != 'type' ? (
                                    <Link
                                        href={`/#section-${i.name}`}
                                        key={i.headerId}
                                        className="nav_item"
                                    >
                                        {t(`header.${i.name}`)}
                                    </Link>
                                ) : (
                                    <Menu
                                        as="div"
                                        className="nav_product"
                                        key={i.headerId}
                                    >
                                        <MenuButton className="nav_product_btn" onClick={()=>setProdActive(!prodActive)}>
                                            <span>{t(`header.type`)}</span>
                                            <FontAwesomeIcon aria-hidden="true" icon={faCaretDown} />
                                        </MenuButton>
                                        <MenuItems transition className="nav_product_items">
                                            {typeData.map(i => (
                                                <MenuItem key={i.typeId}>
                                                    <div onClick={() => handleNavigate(`/type/?type=${i.typeId}`)}>
                                                        {t(`header.typeDropdown.${i.typeName}`)}
                                                    </div>
                                                </MenuItem>
                                            ))}
                                        </MenuItems>
                                    </Menu>
                                ))
                            }

                        </div>
                        {/* 多語 */}
                        <div className='lang' onClick={() => { setLangBtn(!langBtn); }} ref={langBtnRef}>
                            <div className={`lang_btn ${langBtn ? 'active' : ''}`}>
                                <span>{getLang('header')}</span>
                                <FontAwesomeIcon aria-hidden="true" icon={faCaretDown} />
                            </div>
                            <div className={`lang_dropdown ${langBtn ? 'active' : ''}`}>
                                {langData.map(i => (
                                    <div className='lang_dropdown_item' key={i.lang} onClick={() => switchLanguage(i.lang)}>{i.header}</div>
                                ))}
                            </div>
                        </div>

                        <div className={`search ${tableSearch ? 'active' : ''} `} ref={searchBtnRef}>
                            <label htmlFor="table_searchInput" className="sr-only">Search</label>
                            <input id="table_searchInput" type="text" placeholder="Search" onChange={(e) => setKeyword(e.target.value)} ref={tableInputRef} />
                            {tableSearch ? <FontAwesomeIcon icon={faXmark} onClick={() => {
                                setTableSearch(false);
                            }} /> : <FontAwesomeIcon icon={faMagnifyingGlass} onClick={() => {
                                setTableSearch(true);
                                setLangBtn(false);
                                tableInputRef.current?.focus();
                                setTimeout(() => { // scroll到最上方
                                    tableDropdownRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
                                }, 0);
                            }} />}
                            {/* 大版搜尋頁面 */}
                            <div className="search_dropdown" ref={tableDropdownRef}>
                                {filterGame().map((i) => (
                                    <Link
                                        href={`/gameInfo?id=${i.id}`}
                                        className="search_dropdown_item"
                                        key={i.id}
                                        onClick={() => setTableSearch(false)}>
                                        <div className="search_dropdown_item_image">
                                            <img src={t(i.listIcon)} alt={i.title} />
                                        </div>
                                        <div className="search_dropdown_item_info">
                                            <span>{t(i.title)}</span>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
