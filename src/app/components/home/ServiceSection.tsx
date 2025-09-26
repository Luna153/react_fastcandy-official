import React, { useEffect, forwardRef } from 'react';
// Swiper
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Pagination } from 'swiper/modules';
// Component
import SectionTitle from "../../components/SectionTitle";
import ServiceCard from "../../components/ServiceCard";
// Style
import '../../styles/components/home/ServiceSection.scss';
// data
import {serviceData} from '../../data/gameData';

// i18n
import { useTranslation } from 'react-i18next';

interface Props {
    isMobile: boolean,
}
export default function ServiceSection({ isMobile }: Props) {
    const { t } = useTranslation();
    
    return (
        <>
            <div className="section section_service text-center wrap__inner" id="section-service" >
                <SectionTitle title={t('service.title')} fullTitle='SERVICE' subtitle_1={t('service.subtitle_1')}></SectionTitle>
                <div className="service" >
                    {isMobile ? (
                        <Swiper
                            grabCursor={true}
                            slidesPerView={1.1}
                            spaceBetween={20}
                            centeredSlides={true}
                            pagination={{
                                clickable: true,
                            }}
                            modules={[Pagination]}
                            className="service_swiper"
                        >
                            {serviceData.map(card => (
                                
                                <SwiperSlide key={card.id}>
                                    <ServiceCard title={t(card.title)} subtitle={t(card.subtitle)} info={t(card.info)} />
                                </SwiperSlide> 
                                
                            ))}
                        </Swiper>
                    ) :
                        serviceData.map(card => (
                            <ServiceCard key={card.id} title={t(card.title)} subtitle={t(card.subtitle)} info={t(card.info)} />
                        ))
                    }
                </div>
            </div >
        </>
    );
}
