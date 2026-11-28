import React from 'react';
import { CONTACT_INFO } from '@/constants/contact';

export default function JsonLd() {
    const siteUrl = 'https://cevransualti.com';

    const structuredData = {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'ProfessionalService',
                '@id': `${siteUrl}/#organization`,
                name: 'Tarık Çevran | 1. Sınıf Sanayi Dalgıcı ve Su Altı Hizmetleri',
                alternateName: 'Çevran Su Altı Hizmeti',
                url: siteUrl,
                logo: `${siteUrl}/corporate/logo/logo.png`,
                image: `${siteUrl}/tarik-cevran-profile.jpeg`,
                description:
                    'Endüstriyel su altı çözümleri, tersane ve gemi destek operasyonları, su altı kaynak-kesim, NDT/survey ve 7/24 acil arama-kurtarma destek hizmetleri.',
                telephone: CONTACT_INFO?.phoneNumber || undefined,
                address: {
                    '@type': 'PostalAddress',
                    streetAddress: 'Güre / Edremit / Balıkesir',
                },
                address: {
                    '@type': 'PostalAddress',
                    streetAddress: 'Güre / Edremit / Balıkesir',
                    addressLocality: 'Balıkesir',
                    addressRegion: 'Ege, Marmara, Akdeniz, Karadeniz',
                    addressCountry: 'TR',
                },
                areaServed: [
                    {
                        '@type': 'AdministrativeArea',
                        name: 'Ege Bölgesi',
                    },
                    {
                        '@type': 'AdministrativeArea',
                        name: 'Marmara Bölgesi',
                    },
                    {
                        '@type': 'AdministrativeArea',
                        name: 'Akdeniz Bölgesi',
                    },
                    {
                        '@type': 'AdministrativeArea',
                        name: 'Karadeniz Bölgesi',
                    },
                    {
                        '@type': 'Country',
                        name: 'Türkiye',
                    },
                ],
                founder: {
                    '@id': `${siteUrl}/#person`,
                },
                knowsAbout: [
                    '1. Sınıf Sanayi Dalgıçlığı',
                    'Su Altı Kaynak ve Kesim',
                    'Tersane ve Gemi Destek Operasyonları',
                    'Su Altı NDT ve Survey',
                    'Liman ve İskele Bakımı',
                    'Su Altı Arama ve Kurtarma',
                ],
            },
            {
                '@type': 'Person',
                '@id': `${siteUrl}/#person`,
                name: 'Tarık Çevran',
                jobTitle: '1. Sınıf Sanayi Dalgıcı',
                worksFor: {
                    '@id': `${siteUrl}/#organization`,
                },
                url: siteUrl,
            },
        ],
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
    );
}