import React from "react";
import BgGlassmorphism from "@/components/BgGlassmorphism";
import laxImg from "@/images/airports/lax-airport.webp";
import Badge from "@/shared/Badge";
import CitiesHeroSection from "@/app/cities/CitiesHeroSection";
import CitiesInfoSection from "@/app/cities/CitiesInfoSection";
import Head from "next/head";
import schemaData from "@/app/schema";

export async function generateMetadata() {
    return {
        title: "Premium Los Angeles Taxi Service | LAX Transfers & Citywide Transportation | Rosie Taxi Cab",
        description: "Reliable luxury taxi service in Los Angeles for business, tourism & special events. Professional drivers, clean vehicles & 24/7 availability for LAX transfers and citywide rides.",
        robots: "follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large",
        metadataBase: new URL('https://rosietaxicab.com'),
        alternates: {
            canonical: '/taxi-cab-los-angeles/',
        },
        openGraph: {
            title: "Premium Los Angeles Taxi Service | LAX Transfers & Citywide Transportation | Rosie Taxi Cab",
            description: "Top-rated taxi service covering all of Los Angeles - from Hollywood to Downtown, LAX to Universal Studios. Book your ride today (310) 555-7890",
            url: 'https://rosietaxicab.com/taxi-cab-los-angeles/',
            siteName: "Rosie Taxi Cab",
            locale: 'en_US',
            type: 'article',
            publishedTime: '2020-06-08T06:32:29-07:00',
            modifiedTime: '2024-07-26T11:59:32-07:00',
            images: [
                {
                    url: 'https://rosietaxicab.twic.pics/https://rosietaxicab.com/wp-content/uploads/2023/05/los-angeles-skyline-taxi-service.jpg',
                    secureUrl: 'https://rosietaxicab.twic.pics/https://rosietaxicab.com/wp-content/uploads/2023/05/los-angeles-skyline-taxi-service.jpg',
                    alt: 'Professional Taxi Service in Los Angeles',
                },
            ],
        },
        twitter: {
            card: 'summary_large_image',
            title: "Premium Los Angeles Taxi Service | LAX Transfers & Citywide Transportation | Rosie Taxi Cab",
            description: "Top-rated taxi service covering all of Los Angeles - from Hollywood to Downtown, LAX to Universal Studios. Book your ride today (310) 555-7890",
            images: ['https://rosietaxicab.twic.pics/https://rosietaxicab.com/wp-content/uploads/2023/05/los-angeles-skyline-taxi-service.jpg'],
            label1: 'Response Time',
            data1: 'Under 20 minutes'
        },
        other: {
            'og:updated_time': '2024-07-26T11:59:32-07:00',
        }
    };
}

function PageHome() {
    return (
        <>
            <Head>
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
                />
            </Head>
            <main className="nc-PageHome relative overflow-hidden">
                {/* GLASSMOPHIN */}
                <BgGlassmorphism/>

                <div className="container relative space-y-24 mb-24 lg:space-y-28 lg:mb-28">
                    {/* SECTION HERO */}
                    <CitiesHeroSection className="pt-10 lg:pt-16 lg:pb-16"/>
                    <>
                        {/* Hollywood Section */}
                        <CitiesInfoSection
                            heading="Hollywood"
                            text={
                                <>
                                    <p>The heart of the entertainment industry, Hollywood is home to the Walk of Fame, TCL Chinese Theatre, and numerous studios.</p>

                                    <ul className="space-y-4 mt-10">
                                        <li className="flex items-center space-x-4">
                                            <Badge name="01"/>
                                            <span className="font-medium text-neutral-700 dark:text-neutral-300">
                                              Iconic landmarks like the Hollywood Sign and Walk of Fame
                                            </span>
                                        </li>
                                        <li className="flex items-center space-x-4">
                                            <Badge name="02"/>
                                            <span className="font-medium text-neutral-700 dark:text-neutral-300">
                                              Studio tours and live tapings available
                                            </span>
                                        </li>
                                        <li className="flex items-center space-x-4">
                                            <Badge name="03"/>
                                            <span className="font-medium text-neutral-700 dark:text-neutral-300">
                                              Vibrant nightlife and dining options
                                            </span>
                                        </li>
                                    </ul>
                                    <p className="mt-5">
                                        Experience the glitz and glamour of Hollywood with convenient taxi service to all major attractions, perfect for tourists and locals alike.
                                    </p>
                                </>
                            }
                            image="https://www.visittheusa.com/sites/default/files/styles/hero_l/public/images/hero_media_image/2017-01/Getty_515070156_EDITORIALONLY_HollywoodSign_Web72DPI.jpg?itok=0r6k1lKJ"
                            imagePosition="right"
                            buttons={[
                                {url: "hollywood?from=los-angeles", text: "Explore Hollywood"},
                                {url: "hollywood?to=los-angeles", text: "Get Directions"},
                            ]}
                        />

                        {/* Downtown LA Section */}
                        <CitiesInfoSection
                            heading="Downtown Los Angeles"
                            text={
                                <>
                                    <p>Downtown LA offers cultural attractions, sports venues, and a thriving business district in the city's urban core.</p>

                                    <ul className="space-y-4 mt-10">
                                        <li className="flex items-center space-x-4">
                                            <Badge name="01"/>
                                            <span className="font-medium text-neutral-700 dark:text-neutral-300">
                                              Walt Disney Concert Hall and The Broad museum
                                            </span>
                                        </li>
                                        <li className="flex items-center space-x-4">
                                            <Badge name="02"/>
                                            <span className="font-medium text-neutral-700 dark:text-neutral-300">
                                              Staples Center and LA Live entertainment complex
                                            </span>
                                        </li>
                                        <li className="flex items-center space-x-4">
                                            <Badge name="03"/>
                                            <span className="font-medium text-neutral-700 dark:text-neutral-300">
                                              Historic architecture and modern skyscrapers
                                            </span>
                                        </li>
                                    </ul>
                                    <p className="mt-5">
                                        Navigate Downtown LA's busy streets with ease using our reliable taxi service, perfect for business meetings, concerts, or exploring the arts district.
                                    </p>
                                </>
                            }
                            image="https://a.cdn-hotels.com/gdcs/production142/d1395/1e09a7d0-1a5f-11e9-9a02-0242ac11000d.jpg"
                            imagePosition="left"
                            buttons={[
                                {url: "downtown-la?from=los-angeles", text: "Visit Downtown LA"},
                                {url: "downtown-la?to=los-angeles", text: "Learn More"},
                            ]}
                        />

                        {/* Santa Monica Section */}
                        <CitiesInfoSection
                            heading="Santa Monica"
                            text={
                                <>
                                    <p>Santa Monica offers beautiful beaches, the famous pier, and Third Street Promenade shopping district.</p>

                                    <ul className="space-y-4 mt-10">
                                        <li className="flex items-center space-x-4">
                                            <Badge name="01"/>
                                            <span className="font-medium text-neutral-700 dark:text-neutral-300">
                                              Iconic Santa Monica Pier with Pacific Park
                                            </span>
                                        </li>
                                        <li className="flex items-center space-x-4">
                                            <Badge name="02"/>
                                            <span className="font-medium text-neutral-700 dark:text-neutral-300">
                                              Upscale shopping and dining options
                                            </span>
                                        </li>
                                        <li className="flex items-center space-x-4">
                                            <Badge name="03"/>
                                            <span className="font-medium text-neutral-700 dark:text-neutral-300">
                                              Scenic ocean views and beach activities
                                            </span>
                                        </li>
                                    </ul>
                                    <p className="mt-5">
                                        Enjoy stress-free transportation to Santa Monica's coastal attractions with our prompt and professional taxi service.
                                    </p>
                                </>
                            }
                            image="https://media.timeout.com/images/105885980/750/422/image.jpg"
                            imagePosition="right"
                            buttons={[
                                {url: "santa-monica?from=los-angeles", text: "Visit Santa Monica"},
                                {url: "santa-monica?to=los-angeles", text: "Explore More"},
                            ]}
                        />

                        {/* Universal Studios Section */}
                        <CitiesInfoSection
                            heading="Universal Studios Hollywood"
                            text={
                                <>
                                    <p>The world-famous movie studio and theme park offers thrilling rides and behind-the-scenes experiences.</p>

                                    <ul className="space-y-4 mt-10">
                                        <li className="flex items-center space-x-4">
                                            <Badge name="01"/>
                                            <span className="font-medium text-neutral-700 dark:text-neutral-300">
                                              Studio tour and Wizarding World of Harry Potter
                                            </span>
                                        </li>
                                        <li className="flex items-center space-x-4">
                                            <Badge name="02"/>
                                            <span className="font-medium text-neutral-700 dark:text-neutral-300">
                                              Exciting rides based on popular films
                                            </span>
                                        </li>
                                        <li className="flex items-center space-x-4">
                                            <Badge name="03"/>
                                            <span className="font-medium text-neutral-700 dark:text-neutral-300">
                                              Year-round entertainment and events
                                            </span>
                                        </li>
                                    </ul>
                                    <p className="mt-5">
                                        Let us handle the traffic while you enjoy the magic of Universal Studios with convenient drop-off and pick-up service.
                                    </p>
                                </>
                            }
                            image="https://www.universalstudioshollywood.com/webdata/k2/en/us/files/Images/ush-park-map-2023.jpg"
                            imagePosition="left"
                            buttons={[
                                {url: "universal-studios?from=los-angeles", text: "Visit Universal Studios"},
                                {url: "universal-studios?to=los-angeles", text: "Get Tickets"},
                            ]}
                        />
                    </>
                </div>

                <article className="max-w-3xl mx-auto px-4 py-8 bg-white shadow-md rounded-lg">
                    <h1 className="text-3xl font-bold text-gray-800 mb-6">How to Book a Taxi Cab in Los Angeles with Rosie Taxi Cab</h1>

                    <p className="text-gray-700 mb-4">
                        Need reliable transportation across Los Angeles? <strong>Rosie Taxi Cab</strong> provides premium service throughout LA's diverse neighborhoods. Whether you're visiting attractions, heading to business meetings, or catching a flight, our professional drivers ensure comfortable and efficient travel across the city.
                    </p>

                    <h2 className="text-2xl font-semibold text-gray-800 mt-6 mb-3">Los Angeles Taxi Services Available 24/7</h2>
                    <p className="text-gray-700 mb-4">
                        Searching for <strong>taxi near me Los Angeles</strong> or <strong>LA taxi service</strong>? Rosie Taxi Cab operates around the clock to serve all areas of Los Angeles. We offer competitive flat rates for popular routes including:
                    </p>
                    <ul className="list-disc list-inside text-gray-700 mb-4">
                        <li><strong>LAX to Downtown LA taxi</strong></li>
                        <li><strong>Hollywood to Santa Monica taxi</strong></li>
                        <li><strong>Beverly Hills to Universal Studios taxi</strong></li>
                        <li><strong>Airport transfers to Burbank and Long Beach</strong></li>
                    </ul>

                    <h2 className="text-2xl font-semibold text-gray-800 mt-6 mb-3">Rosie Taxi Cab to LAX and All Major Destinations</h2>
                    <p className="text-gray-700 mb-4">
                        Our <strong>Los Angeles to LAX taxi service</strong> provides stress-free airport transportation with professional drivers who know all the best routes. We serve all LA-area airports including:
                    </p>
                    <ul className="list-disc list-inside text-gray-700 mb-4">
                        <li><strong>LAX taxi service</strong> (Los Angeles International)</li>
                        <li><strong>Burbank Airport taxi</strong> (Hollywood Burbank)</li>
                        <li><strong>Long Beach Airport transportation</strong></li>
                        <li><strong>Ontario International Airport service</strong></li>
                    </ul>

                    <h2 className="text-2xl font-semibold text-gray-800 mt-6 mb-3">How to Book Your Los Angeles Taxi</h2>
                    <p className="text-gray-700 mb-3">Booking your LA taxi is simple:</p>
                    <ul className="list-disc list-inside text-gray-700 mb-4">
                        <li>Call our dispatch for immediate service anywhere in Los Angeles</li>
                        <li>Use our website or app to schedule rides in advance</li>
                        <li>Find us when you search <strong>taxi near me Los Angeles</strong></li>
                    </ul>

                    <p className="text-gray-700 mb-4">
                        Unlike rideshare services, Rosie Taxi Cab offers guaranteed availability, professional drivers, and fixed rates for common routes throughout Los Angeles.
                    </p>

                    <h2 className="text-2xl font-semibold text-gray-800 mt-6 mb-3">Why Choose Rosie Taxi Cab in Los Angeles?</h2>
                    <p className="text-gray-700 mb-4">
                        As LA's premier taxi service, we provide:
                    </p>
                    <ul className="list-disc list-inside text-gray-700 mb-4">
                        <li>Clean, comfortable vehicles maintained to highest standards</li>
                        <li>Drivers with extensive knowledge of LA's complex roadways</li>
                        <li>24/7 availability for all your transportation needs</li>
                        <li>Competitive rates with no surge pricing</li>
                    </ul>

                    <p className="text-gray-800 italic">
                        Need transportation in Los Angeles? Book with Rosie Taxi Cab for reliable, professional service throughout the city.
                    </p>
                </article>
            </main>
        </>
    );
}

export default PageHome;