const PAGE_TYPES = {
    '/zbiory-zadan/': 'CollectionPage',
    '/matematyka/': 'CollectionPage',
    '/fizyka/': 'CollectionPage',
    '/opinie/': 'WebPage',
    '/o-mnie/': 'ProfilePage',
    '/kontakt/': 'ContactPage'
};

const ROUTES_WITH_OFFER = ['/', '/kontakt/'];

const website = (siteUrl) => ({
    '@type': 'WebSite',
    '@id': `${siteUrl}/#website`,
    url: `${siteUrl}/`,
    name: 'Korepetycje z matematyki i fizyki - Kamil Kowalewski',
    inLanguage: 'pl-PL',
    publisher: { '@id': `${siteUrl}/#person` }
});

const person = (siteUrl) => ({
    '@type': 'Person',
    '@id': `${siteUrl}/#person`,
    name: 'Kamil Karol Kowalewski',
    alternateName: 'Kamil Kowalewski',
    url: `${siteUrl}/o-mnie/`,
    image: `${siteUrl}/img/kamil-kowalewski-korepetytor.jpg`,
    jobTitle: 'Korepetytor matematyki i fizyki',
    affiliation: {
        '@type': 'CollegeOrUniversity',
        name: 'Akademia Górniczo-Hutnicza w Krakowie'
    },
    knowsAbout: ['Matematyka rozszerzona', 'Fizyka rozszerzona', 'Analiza matematyczna', 'Mechanika']
});

const tutoring = (siteUrl) => ({
    '@type': 'Service',
    '@id': `${siteUrl}/#korepetycje`,
    name: 'Indywidualne korepetycje online z matematyki i fizyki',
    serviceType: 'Korepetycje online',
    provider: { '@id': `${siteUrl}/#person` },
    areaServed: { '@type': 'Country', name: 'Polska' },
    availableChannel: {
        '@type': 'ServiceChannel',
        serviceUrl: `${siteUrl}/kontakt/`
    },
    offers: {
        '@type': 'Offer',
        url: `${siteUrl}/kontakt/`,
        priceSpecification: {
            '@type': 'UnitPriceSpecification',
            price: '100',
            priceCurrency: 'PLN',
            referenceQuantity: { '@type': 'QuantitativeValue', value: '60', unitCode: 'MIN' }
        }
    }
});

const webPage = (siteUrl, route, { title, description }) => ({
    '@type': PAGE_TYPES[route] || 'WebPage',
    '@id': `${siteUrl}${route}#webpage`,
    url: `${siteUrl}${route}`,
    name: title,
    description,
    inLanguage: 'pl-PL',
    isPartOf: { '@id': `${siteUrl}/#website` },
    ...(route === '/o-mnie/' && { mainEntity: { '@id': `${siteUrl}/#person` } }),
    ...(route !== '/' && { breadcrumb: { '@id': `${siteUrl}${route}#breadcrumb` } })
});

const breadcrumb = (siteUrl, route, name) => ({
    '@type': 'BreadcrumbList',
    '@id': `${siteUrl}${route}#breadcrumb`,
    itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Strona główna', item: `${siteUrl}/` },
        { '@type': 'ListItem', position: 2, name, item: `${siteUrl}${route}` }
    ]
});

export function buildStructuredData(siteUrl, route, { name, pl }) {
    return {
        '@context': 'https://schema.org',
        '@graph': [
            website(siteUrl),
            person(siteUrl),
            webPage(siteUrl, route, pl),
            ...(ROUTES_WITH_OFFER.includes(route) ? [tutoring(siteUrl)] : []),
            ...(route !== '/' ? [breadcrumb(siteUrl, route, name)] : [])
        ]
    };
}
