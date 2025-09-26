/* eslint-disable-next-line @next/next/no-img-element */
'use client';

import React from 'react';
import Link from 'next/link';
// Swiper
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Pagination } from 'swiper/modules';
// Component
import SectionTitle from "../../components/SectionTitle";
// Style
import '../../styles/components/home/FeatureSection.scss';
// i18n
import { useTranslation } from 'react-i18next';
const version = process.env.NEXT_PUBLIC_BUILD_VERSION;

// Data
import { featureData } from '../../data/gameData';
import { faRightLong } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';



export default function FeatureSection() {
    const { t } = useTranslation();

    return (
        <>
            <div className="section section_feature wrap__inner" id="section-feature">
                <SectionTitle title={t('feature.title')} fullTitle='FEATURED GAMES'></SectionTitle>
                <div className="feature">
                    <Swiper
                        slidesPerView={1}
                        spaceBetween={5}
                        breakpoints={{
                            320: {
                                slidesPerView: 1,
                            },
                            769: {
                                slidesPerView: 3,
                            },

                        }}
                        modules={[Pagination]}
                        className="feature_swiper"
                    >
                        {featureData.map((card) => (
                            <SwiperSlide key={card.id}>
                                <Link href={`/gameInfo?id=${card.id}`} className="feature_image" data-aos="fade-right" data-aos-duration="1000">
                                    <img className='feature_image_bg' src={card.bgUrl} alt={card.name} />
                                    <img className='feature_image_actor' src={card.actorUrl} alt={card.name} />
                                    <img className='feature_image_text' src={`${t(card.textUrl)}?v=${version}`} alt={card.name} />

                                </Link>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
                <Link href={'/type/?type'} className="section_button section_button-right">
                    <span>{t('feature.button')}</span>
                    <FontAwesomeIcon icon={faRightLong} />
                </Link>
            </div >
        </>
    );
}

