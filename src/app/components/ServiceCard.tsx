'use client';
import React from 'react';
// Style
import '../styles/components/ServiceCard.scss';
// i18n
import { useTranslation } from 'react-i18next';

interface serviceCardProps {
    title: string,
    subtitle: string,
    info: string,
}

export default function ServiceCard({ title, subtitle, info }: serviceCardProps) {
    const { t } = useTranslation();
    
    return (
        <>
            <div className="service_card" data-aos="flip-right">
                <div className="service_card_bg"></div>
                <div className="service_card_title glowSans-700">{title}
                </div>
                <div className="service_card_subtitle">{subtitle}
                </div>
                <div className="service_card_info">{info}
                </div>
            </div>
        </>
    );
}
