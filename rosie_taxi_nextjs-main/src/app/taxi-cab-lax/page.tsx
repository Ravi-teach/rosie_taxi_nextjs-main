import React from "react";
import BgGlassmorphism from "@/components/BgGlassmorphism";
import laxImg from "@/images/airports/lax-airport.webp";
import Badge from "@/shared/Badge";
import CitiesHeroSection from "@/app/cities/CitiesHeroSection";
import CitiesInfoSection from "@/app/cities/CitiesInfoSection";
import PageEndLinks from "@/components/PageEndLinks";
import TwoColumnFAQ from "@/components/Faq";
import Head from "next/head";
import schemaData from "@/app/schema";
 export async function generateMetadata() {
    return {
        title: "Taxi cab Los Angeles Opens 24/7 - Save 20% Now | Rosie Taxi Cab",
        description: "Fast, reliable, and affordable taxi service in Los Angeles, CA. 24/7 local and airport transportation to LAX, Burbank, and Ventura County. Book your ride now!",
        robots: "follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large",
        metadataBase: new URL('https://rosietaxicab.com'),
        alternates: {
            canonical: '/taxi-cab-los-angeles/',
        },
        openGraph: {
            title: "Taxi cab Los Angeles Opens 24/7 - Save 20% Now | Rosie Taxi Cab",
            description: "Going From Los Angeles To LAX, BOB, SBA Is Easy Now With A Reliable Taxi Cab Based Here in Los Angeles, CA. Call Now (805) 258-8937 For The Best Airport Transportation Service Now And Guaranteed. We Are The Best",
            url: 'https://rosietaxicab.com/taxi-cab-los-angeles/',
            siteName: "Rosie Taxi Cab",
            locale: 'en_US',
            type: 'article',
            publishedTime: '2020-06-08T06:32:29-07:00',
            modifiedTime: '2024-07-26T11:59:32-07:00',
            images: [
                {
                    url: 'https://rosietaxicab.twic.pics/https://rosietaxicab.com/wp-content/uploads/2021/03/lax-airport-LAXBATHROOM0318.jpg',
                    secureUrl: 'https://rosietaxicab.twic.pics/https://rosietaxicab.com/wp-content/uploads/2021/03/lax-airport-LAXBATHROOM0318.jpg',
                    alt: 'Taxi cab Los Angeles',
                },
            ],
        },
        twitter: {
            card: 'summary_large_image',
            title: "Taxi cab Los Angeles Opens 24/7 - Save 20% Now | Rosie Taxi Cab",
            description: "Going From Los Angeles To LAX, BOB, SBA Is Easy Now With A Reliable Taxi Cab Based Here in Los Angeles, CA. Call Now (805) 258-8937 For The Best Airport Transportation Service Now And Guaranteed. We Are The Best",
            images: ['https://rosietaxicab.twic.pics/https://rosietaxicab.com/wp-content/uploads/2021/03/lax-airport-LAXBATHROOM0318.jpg'],
            label1: 'Time to read',
            data1: '7 minutes'
        },
        other: {
            'og:updated_time': '2024-07-26T11:59:32-07:00',
        }
    };
}

 function PageHome() {
    const faqItems = [
        {
            question: "How far is Los Angeles from LAX?",
            answer: "The drive from Los Angeles to LAX takes about 30-40 minutes depending on traffic."
        },
        {
            question: "How do I order a cab/private car in Los Angeles?",
            answer: "Ordering is simple. Enter your pickup and drop-off location, choose a date and time, and complete your payment online."
        },
        {
            question: "What is the minimum charge to LAX?",
            answer: "The minimum fare to LAX ranges from $40 to $60 depending on traffic and time of day."
        },
        {
            question: "How long does it take to get a driver?",
            answer: "Typically, it takes about 10-15 minutes for a driver to arrive within the city. For locations outside the city, it may take longer."
        },
        {
            question: "Is Rosie Taxi Cab Open 24/7 in Los Angeles?",
            answer: "Yes. We are available 24/7 for your transportation needs, offering reliable and quick service."
        },
        {
            question: "How do I find a good taxi near Los Angeles?",
            answer: "To find a reliable taxi service, check online reviews, the company's ratings, and ensure they have a local presence. Rosie Taxi Cab is well-rated and dependable."
        },
        {
            question: "Do you accept card payments?",
            answer: "Yes, we accept all major credit cards. We are a cashless service for your convenience."
        },
        {
            question: "What cities do you service?",
            answer: "We proudly serve Los Angeles and surrounding areas, as well as other destinations across California."
        },
        {
            question: "Can I call on the same day to go to LAX?",
            answer: "Yes, but we recommend making a reservation for a guaranteed pickup and timely arrival."
        }
    ];

    const routes = [
        { name: 'Transportation service from Los Angeles to LAX', href: '#' },
        { name: 'Transportation service from Los Angeles to Burbank', href: '#' },
        { name: 'Transportation service from Los Angeles to Santa Barbara', href: '#' },
        { name: 'Transportation service from Los Angeles to John Wayne Airport', href: '#' },
        { name: 'Transportation service from Los Angeles to Hollywood', href: '#' },
        { name: 'Transportation service from Los Angeles to Disneyland', href: '#' },
        { name: 'Transportation service from Los Angeles to Universal Studios', href: '#' },
        { name: 'Transportation service from Los Angeles to Rodeo Drive, Beverly Hills', href: '#' },
        { name: 'Transportation service from Los Angeles to Malibu', href: '#' },
    ];

    return (
        <>
            <Head>
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
                />
            </Head>
            <main className="nc-PageHome relative overflow-hidden dark:bg-neutral-900 dark:text-white">
                <BgGlassmorphism />
                <div className="container relative space-y-24 mb-24 lg:space-y-28 lg:mb-28 leading-6">
                    <CitiesHeroSection className="pt-10 lg:pt-16 lg:pb-16"/>
                    <CitiesInfoSection
                        className="leading-6"
                        heading="ROSIE TAXI CAB LOS ANGELES OPEN 24/7"
                        text={
                            <>
                                <ul className="space-y-4 mt-10 list-inside list-disc">
                                    <li className="items-center space-x-4">
                                        <span className="font-medium text-neutral-700 dark:text-neutral-300">MOST RELIABLE LOS ANGELES TAXI SERVICE</span>
                                    </li>
                                    <li className="items-center space-x-4">
                                        <span className="font-medium text-neutral-700 dark:text-neutral-300">COURTEOUS DRIVER</span>
                                    </li>
                                    <li className="items-center space-x-4">
                                        <span className="font-medium text-neutral-700 dark:text-neutral-300">ON DEMAND 24/7 LOCAL TAXIS LOS ANGELES</span>
                                    </li>
                                </ul>
                                <p className="mt-5">
                                    At Rosie Taxi Cab Los Angeles, we are open 24/7 to meet your travel needs. Whether you need a quick ride across the city, a late-night pickup, or an early morning airport transfer, count on us for prompt and friendly service every time!
                                </p>
                            </>
                        }
                        image={laxImg}
                        imagePosition="right"
                    />
                    <CitiesInfoSection
                        className="leading-6"
                        heading="Everything You Need To Know About Los Angeles"
                        text={
                            <>
                                <p>Los Angeles is the entertainment capital of the world, offering world-class attractions, beautiful beaches, and endless dining and shopping options. It's easy to get around with Rosie Taxi Cab, available 24/7 for all your transportation needs.</p>
                            </>
                        }
                        image={laxImg}
                        imagePosition="left"
                        buttons={[{url: "https://www.discoverlosangeles.com/", text: "Read More"}]}
                    />
                    <CitiesInfoSection
                        className="leading-6"
                        heading="Things To Do In Los Angeles Presented To You By Rosie Taxi Cab"
                        text={
                            <>
                                <p>From the Hollywood Walk of Fame to Santa Monica Pier, there's no shortage of attractions in Los Angeles. Choose Rosie Taxi Cab to get around the city and make the most of your trip, whether you're visiting Disneyland or the Getty Museum.</p>
                            </>
                        }
                        image={laxImg}
                        imagePosition="right"
                        buttons={[{url: "https://www.discoverlosangeles.com/things-to-do", text: "Things to Do In Los Angeles"}]}
                    />
                    <TwoColumnFAQ faqItems={faqItems}/>
                    <PageEndLinks routes={routes}/>
                </div>
            </main>
        </>
    );
}
export default PageHome;
