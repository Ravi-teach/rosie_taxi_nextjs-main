import React from "react";
import BgGlassmorphism from "@/components/BgGlassmorphism";

import CitiesHeroSection from "@/app/cities/CitiesHeroSection";
import CitiesInfoSection from "@/app/cities/CitiesInfoSection";
import CityOfThousandOaks from "@/images/cities/city_of_thousand_oaks.jpg"
import CivilArtPlaza from "@/images/cities/Civil_Art_Plaza_Thousand_Oaks.jpg"
import ParadiseFalls from "@/images/cities/paradise_falls.jpg"
import WildWoodRegionalPark from "@/images/cities/wildwood_regional_park.jpg"
import TwoColumnFAQ from "@/components/Faq";
import PageEndLinks from "@/components/PageEndLinks";
import PopularAirports from "@/components/PopularAirports";
import Head from "next/head";
import schemaData from "@/app/schema";

export async function generateMetadata() {
    return {
        title: "Thousand Oaks Taxi Cab,24/7 LAX & Burbank Airport Rides,Rosie Taxi Cab",
        description: "ROSIE TAXI CAB THOUSAND OAKS 24/7 ORDER ONLINE SAVE 20% NOW | CALL NOW (805) 258-8937 TAXI CAB NEAR ME THOUSAND OAKS CA | AIRPORT TRANSPORTATION",
        robots: "follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large",
        metadataBase: new URL('https://rosietaxicab.com'),
        alternates: {
            canonical: '/taxi-cab-thousand-oaks/',
        },
        openGraph: {
            title: "Thousand Oaks Taxi Cab | 24/7 LAX & Burbank Airport Rides | Rosie Taxi Cab",
            description: "Premier taxi Cab in Thousand Oaks for business travelers, Amgen commuters, and LAX/Burbank airport transfers. Luxury SUVs & corporate discounts. (805) 258-8937",
            url: 'https://rosietaxicab.com/taxi-cab-thousand-oaks/',
            siteName: "Rosie Taxi Cab",
            locale: 'en_US',
            type: 'article',
            publishedTime: '2020-06-08T06:32:29-07:00',
            modifiedTime: '2024-07-26T11:59:32-07:00',
            images: [
                {
                    url: 'https://rosietaxicab.twic.pics/https://rosietaxicab.com/wp-content/uploads/2023/04/thousand-oaks-luxury-taxi.jpg',
                    secureUrl: 'https://rosietaxicab.twic.pics/https://rosietaxicab.com/wp-content/uploads/2023/04/thousand-oaks-luxury-taxi.jpg',
                    alt: 'Luxury Taxi Cab in Thousand Oaks',
                },
            ],
        },
        twitter: {
            card: 'summary_large_image',
            title: "Thousand Oaks Taxi Cab | 24/7 LAX & Burbank Airport Rides | Rosie Taxi Cab",
            description: "Premier taxi Cab in Thousand Oaks for business travelers, Amgen commuters, and LAX/Burbank airport transfers. Luxury SUVs & corporate discounts. (805) 258-8937",
            images: ['https://rosietaxicab.twic.pics/https://rosietaxicab.com/wp-content/uploads/2023/04/thousand-oaks-luxury-taxi.jpg'],
            label1: 'Response Time',
            data1: 'Under 20 minutes'
        },
        other: {
            'og:updated_time': '2024-07-26T11:59:32-07:00',
        }
    };
}

 function PageHome() {
    const routes = [
        { name: 'Transportation service from Ventura to LAX', href: '#' },
        { name: 'Transportation service from Ventura to BOB AIRPORT', href: '#' },
        { name: 'Transportation service from Thousand Oaks to SBA', href: '#' },
        { name: ' Transportation service from Thousand Oaks to John Wayne Airport ', href: '#' },
        { name: 'Transportation service from Thousand Oaks to Los Angeles', href: '#' },
        { name: 'Transportation service from Thousand Oaks to Hollywood', href: '#' },
        { name: ' Transportation service from Thousand Oaks to Burbank ', href: '#' },
        { name: ' Transportation service from Thousand Oaks to Disney Land ', href: '#' },
        { name: 'Transportation service from Thousand Oaks to Universal Studios ', href: '#' },
        { name: ' Transportation service from Thousand Oaks to Rodeo dr Beverly Hills ', href: '#' },
        { name: 'Transportation service from Thousand Oaks to San Diego ', href: '#' },
        { name: 'Transportation service from Thousand Oaks to Westlake Village ', href: '#' },
        { name: ' Transportation service from Thousand Oaks to Santa Monica ', href: '#' },
        { name: ' Transportation service from Thousand Oaks to Holmby Hills ', href: '#' },
        { name: ' Transportation service from Thousand Oaks to Malibu ', href: '#' },
    ]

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
                        <CitiesInfoSection
                            heading="Civil Art Palaza"
                            text={
                                <>
                                    <p>
                                        Discover the heart of culture and entertainment at Civic Arts Plaza Thousand
                                        Oaks, the premier performing arts center in Ventura County. Located in the
                                        vibrant city of Thousand Oaks, the Bank of America Performing Arts Center offers
                                        world-class theater productions, concerts, ballet, comedy shows, and family
                                        events, all near popular destinations like The Lakes at Thousand Oaks and the
                                        Thousand Oaks Mall. Whether you're attending a Broadway show, a live concert, or
                                        a community event, the Civic Arts Plaza is a must-visit cultural landmark. For
                                        easy and reliable transportation, many visitors choose trusted taxi cab services
                                        in Thousand Oaks to get to and from the Civic Arts Plaza quickly and
                                        comfortably. Booking a Thousand Oaks taxi cab ensures you arrive on time and
                                        stress-free, while taxi cabs near Civic Arts Plaza are always available after
                                        the show to take you home safely. Experience the best of Thousand Oaks arts and
                                        entertainment with the convenience of local taxi services!
                                    </p>

                                </>
                            }
                            image={CivilArtPlaza}
                            imagePosition="right"
                            buttons={[
                                {url: "/booking?from=thousand-oaks", text: "Book a Cab"},

                            ]}
                        />


                        <CitiesInfoSection
                            heading="City of Thousand Oaks"
                            text={
                                <>
                                    <p>City of Thousand Oaks</p>

                                    <ul className="space-y-4 mt-10">
                                        <li className="flex items-center space-x-4">

                                        <span className="font-medium text-neutral-700 dark:text-neutral-300">
                          A preserved ranch offering tours and events
                        </span>
                                        </li>
                                        <li className="flex items-center space-x-4">

                                        <span className="font-medium text-neutral-700 dark:text-neutral-300">
                          Perfect for photography, picnics, and history buffs
                        </span>
                                        </li>
                                        <li className="flex items-center space-x-4">

                                        <span className="font-medium text-neutral-700 dark:text-neutral-300">
                          Features gardens, a barn, and an equestrian center
                        </span>
                                        </li>
                                    </ul>
                                    <p className="mt-5">
                                        Explore the rich history of the Camarillo Ranch with guided tours, outdoor
                                        events, and scenic views perfect for a relaxing day out.
                                    </p>
                                </>
                            }
                            image={CityOfThousandOaks}
                            imagePosition="left"
                            buttons={[
                                {url: "camarillo_ranch?from=camarillo", text: "Visit Camarillo Ranch"},
                                {url: "camarillo_ranch?to=camarillo", text: "Plan Your Visit"},
                            ]}
                        />

                        <CitiesInfoSection
                            heading="Adolfo Camarillo High School"
                            text={
                                <>
                                    <p>Adolfo Camarillo High School is a well-known educational institution in the heart
                                        of Camarillo, renowned for its commitment to academics and community
                                        involvement.</p>

                                    <ul className="space-y-4 mt-10">
                                        <li className="flex items-center space-x-4">

                                        <span className="font-medium text-neutral-700 dark:text-neutral-300">
                          A leader in academic excellence and extracurricular activities
                        </span>
                                        </li>
                                        <li className="flex items-center space-x-4">

                                        <span className="font-medium text-neutral-700 dark:text-neutral-300">
                          Hosts community events, sports, and performances
                        </span>
                                        </li>
                                        <li className="flex items-center space-x-4">

                                        <span className="font-medium text-neutral-700 dark:text-neutral-300">
                          A center for youth engagement and empowerment
                        </span>
                                        </li>
                                    </ul>
                                    <p className="mt-5">
                                        Adolfo Camarillo High School is more than just an educational institution—it is
                                        a key community hub where students, families, and residents gather to celebrate
                                        school spirit and local culture.
                                    </p>
                                </>
                            }
                            image={ParadiseFalls}
                            imagePosition="right"
                            buttons={[
                                {url: "adolfo_camarillo_high?from=camarillo", text: "Explore the School"},
                                {url: "adolfo_camarillo_high?to=camarillo", text: "Learn More"},
                            ]}
                        />

                        {/* Pleasant Valley Historical Society Section */}
                        <CitiesInfoSection
                            heading="Pleasant Valley Historical Society"
                            text={
                                <>
                                    <p>The Pleasant Valley Historical Society preserves the rich history of Camarillo
                                        and the surrounding areas, with exhibits, events, and educational resources for
                                        visitors of all ages.</p>

                                    <ul className="space-y-4 mt-10">
                                        <li className="flex items-center space-x-4">

                                        <span className="font-medium text-neutral-700 dark:text-neutral-300">
                          Explore local history through exhibits and artifacts
                        </span>
                                        </li>
                                        <li className="flex items-center space-x-4">

                                        <span className="font-medium text-neutral-700 dark:text-neutral-300">
                          Hosts educational programs and community events
                        </span>
                                        </li>
                                        <li className="flex items-center space-x-4">

                                        <span className="font-medium text-neutral-700 dark:text-neutral-300">
                          A valuable resource for history enthusiasts
                        </span>
                                        </li>
                                    </ul>
                                    <p className="mt-5">
                                        Discover the rich heritage of Camarillo and its people at the Pleasant Valley
                                        Historical Society, where you can explore exhibits and learn about the region’s
                                        fascinating past.
                                    </p>
                                </>
                            }
                            image={WildWoodRegionalPark}
                            imagePosition="left"
                            buttons={[
                                {
                                    url: "pleasant_valley_historical?from=camarillo",
                                    text: "Visit the Historical Society"
                                },
                                {url: "pleasant_valley_historical?to=camarillo", text: "Learn About Local History"},
                            ]}
                        />

                    </>


                </div>
                <h1 className={'content-center align-middle'}>Taxi cab Thousand Oaks Opens 24/7 - Save 20% Now | Rosie
                    Taxi Cab</h1>

                <PopularAirports/>
                <PageEndLinks routes={routes}/>

                <article className="max-w-3xl mx-auto px-4 py-8 bg-white shadow-md rounded-lg">
                    <h1 className="text-3xl font-bold text-gray-800 mb-6">Reliable Thousand Oaks Taxi Cab Services –
                        Ride 24/7 with Rosie Taxi Cab</h1>

                    <p className="text-gray-700 mb-4">
                        Looking for fast, dependable <strong>Thousand Oaks taxi service</strong>? <strong>Rosie Taxi
                        Cab</strong> is the top choice for local and long-distance rides. Whether you’re heading to the
                        airport or across town, Rosie offers clean vehicles, professional drivers, and 24/7 service that
                        Thousand Oaks residents can count on.
                    </p>

                    <h2 className="text-2xl font-semibold text-gray-800 mt-6 mb-3">24/7 Taxi Service in Thousand
                        Oaks</h2>
                    <p className="text-gray-700 mb-4">
                        Need a <strong>taxi near Thousand Oaks</strong> right now? Whether you’re searching for
                        a <strong>taxi near me open</strong> or planning ahead, Rosie Taxi Cab is always available.
                        Unlike Uber or Lyft, we offer consistent pricing with no surprise surcharges, and our drivers
                        know Thousand Oaks neighborhoods inside and out.
                    </p>

                    <h2 className="text-2xl font-semibold text-gray-800 mt-6 mb-3">Airport Transportation from Thousand
                        Oaks</h2>
                    <p className="text-gray-700 mb-4">
                        Catching a flight? Trust Rosie for comfortable and on-time rides to major airports like LAX,
                        Burbank, and Santa Barbara. Our <strong>Thousand Oaks to airport taxi</strong> service is
                        perfect for both early morning and late-night travelers.
                    </p>

                    <p className="text-gray-700 mb-3">Popular routes include:</p>
                    <ul className="list-disc list-inside text-gray-700 mb-4">
                        <li><strong>Taxi Thousand Oaks to LAX</strong></li>
                        <li><strong>Thousand Oaks to Burbank Airport taxi</strong></li>
                        <li><strong>Thousand Oaks taxi to Santa Barbara Airport</strong></li>
                    </ul>

                    <h2 className="text-2xl font-semibold text-gray-800 mt-6 mb-3">Easy Booking with Rosie Taxi Cab</h2>
                    <p className="text-gray-700 mb-3">Booking your ride is quick and hassle-free:</p>
                    <ul className="list-disc list-inside text-gray-700 mb-4">
                        <li>Call for immediate or scheduled pickup</li>
                        <li>Reserve online in minutes</li>
                        <li>Search <strong>taxi Thousand Oaks near me</strong> and select Rosie Taxi Cab</li>
                    </ul>

                    <p className="text-gray-700 mb-4">
                        Rosie offers better value than <strong>Uber Thousand Oaks</strong> or <strong>Lyft Thousand
                        Oaks</strong> with no surge pricing, friendly local drivers, and personalized service.
                    </p>

                    <h2 className="text-2xl font-semibold text-gray-800 mt-6 mb-3">Why Choose Rosie Taxi Cab in Thousand
                        Oaks?</h2>
                    <p className="text-gray-700 mb-4">
                        Rosie Taxi Cab is the most trusted name in <strong>cab service in Thousand Oaks</strong>. We
                        prioritize safety, punctuality, and customer satisfaction. From quick errands to airport runs,
                        we’re committed to making your ride smooth and stress-free.
                    </p>

                    <p className="text-gray-700 mb-4">
                        Every Rosie driver is licensed, courteous, and knowledgeable about Thousand Oaks and surrounding
                        areas.
                    </p>

                    <p className="text-gray-800 italic">
                        Don’t settle for just any taxi—choose Rosie for Thousand Oaks’ most reliable, 24/7 taxi
                        experience. Book today!
                    </p>
                </article>

            </main>

        </>


    );
 }

export default PageHome;
