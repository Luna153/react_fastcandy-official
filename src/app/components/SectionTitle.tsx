'use client';
import React from 'react';

interface titleProps {
    title: string;
    fullTitle: string;
    subtitle_1?: string;
    subtitle_2?: string;
};

export default function SectionTitle({ title, fullTitle, subtitle_1, subtitle_2 }: titleProps) {
    return (
        <>
            <div className="section_title" data-aos="fade-up" >
                <span>{title}</span>
            </div>
            <div className='section_title_en text-center mt-2' data-aos="fade-up">{fullTitle}</div>
            {subtitle_1 ? (
                <div className="section_subtitle" data-aos="fade-up">
                    <span>{subtitle_1}</span>
                    <span>{subtitle_2}</span>
                </div>
            ) : null}

        </>
    );
}
