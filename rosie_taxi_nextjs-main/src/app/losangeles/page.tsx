import React from "react";
import BgGlassmorphism from "@/components/BgGlassmorphism"
import CitiesHeroSection from "@/app/cities/CitiesHeroSection";
import CitiesInfoSection from "@/app/cities/CitiesInfoSection";
import TwoColumnFAQ from "@/components/Faq";
import PageEndLinks from "@/components/PageEndLinks";
import Head from "next/head";
import schemaData from "@/app/schema";

export async function generateMetadata() {
    return {
        title: "LAX Taxi Service 24/7 | Fast & Affordable Rides in Los Angeles | Rosie Taxi Cab",
        description: "Reliable taxi service in Los Angeles for LAX, BUR, SNA & citywide rides. Book your LA taxi cab now! 24/7 service. Call (805) 258-8937 for quick pickups.",
        robots: "follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large",
        metadataBase: new URL('https://rosietaxicab.com'),
        alternates: {
            canonical: '/taxi-los-angeles/',
        },
        openGraph: {
            title: "LAX Taxi Service 24/7 | Fast & Affordable Rides in Los Angeles | Rosie Taxi Cab",
            description: "Reliable taxi service in Los Angeles for LAX, BUR, SNA & citywide rides. Book your LA taxi cab now! 24/7 service. Call (805) 258-8937 for quick pickups.",
            url: 'https://rosietaxicab.com/taxi-los-angeles/',
            siteName: "Rosie Taxi Cab",
            locale: 'en_US',
            type: 'article',
            publishedTime: '2020-06-08T06:32:29-07:00',
            modifiedTime: '2024-07-26T11:59:32-07:00',
            images: [
                {
                    url: 'https://rosietaxicab.twic.pics/https://rosietaxicab.com/wp-content/uploads/2021/03/lax-taxi-service.jpg',
                    secureUrl: 'https://rosietaxicab.twic.pics/https://rosietaxicab.com/wp-content/uploads/2021/03/lax-taxi-service.jpg',
                    alt: 'Los Angeles Taxi Service at LAX',
                },
            ],
        },
        twitter: {
            card: 'summary_large_image',
            title: "LAX Taxi Service 24/7 | Fast & Affordable Rides in Los Angeles | Rosie Taxi Cab",
            description: "Reliable taxi service in Los Angeles for LAX, BUR, SNA & citywide rides. Book your LA taxi cab now! 24/7 service. Call (805) 258-8937 for quick pickups.",
            images: ['https://rosietaxicab.twic.pics/https://rosietaxicab.com/wp-content/uploads/2021/03/lax-taxi-service.jpg'],
            label1: 'Time to read',
            data1: '5 minutes'
        },
        other: {
            'og:updated_time': '2024-07-26T11:59:32-07:00',
        }
    };
}
function PageHome() {
    const faqItems = [
        {
            question: "How far is Ventura from LAX ? ",
            answer: "The drive from Ventura to LAX is between 1hr 30 min on weekdays and 2hr on weekends."
        },
        {
            question: "how to order a cab / private car in Ventura ?",
            answer: "Ordering online has became easier. First, type in your pick up and drop off location within our booking system, choose a date and time. And make a payment on check out and you’re all set."
        },
        {
            question: "How much is the minimun charge to lax ?",
            answer: "Our minimum charge to lax run from $160 to $200 depending on a lot of factors. Date and time of your travel, how many people, etc. We charge per car a flat rate that can accommodate 4 people. Now for a large party of people we usually suggest 2 cars or 1 XL Car that can fit 6 people."
        },
        {
            question: "how long does it take to get a driver ? ",
            answer: "Between 10 to 15 min in the city. Now if you’re outside the city the pick up time will fluctuate depending on the distance the driver to drive to get at your location. If you order online you won’t lose your place."
        },
        {
            question: "Does Rosie Taxi Cab Open 24/7 is the best ? ",
            answer: "Yes. We are the best transportation company in Ventura’s County. It’s not an opinion. It’s a proven track record that corroborate our partnership with Lyft’s concierge to service all over CA. While old taxis take at least 30 min for a pick up we usually are there between 10-15 min.  We offer several transportation solutions such as : Airport rides, nemt, Accounts, Online Booking and Online payment, etc."
        },
        {
            question: "how to find a good taxi near Ventura CA ? ",
            answer: `You see most of the mediocre transportation companies in Ventura are all rated 5 stars with 2 to 3 cars on board. How is it possible they can be quick and efficient ? Here’s our approach to help you understand and choose carefully a reputable taxi service in Ventura CA : First, check the overall rating of their listing in Trip Advisor, the reputation of their reliability, the recommendations and how trustworthy the taxi or private car in the area. In nutshell, finding a reliable taxi cab near me can be tricky but don’t worry Rosie Taxi Cab is the most reliable taxi service in Ventura’s County and it is open 24/7. We’ve the experience and the technology to operate efficiently. 
`
        }
        ,
        {
            question: "Do you take card payment ?",
            answer: `Yes. We take all major cards. We are cashless, we work on demand, we help you design the trip you want and more affordable than the conventional taxis.`
        }
        ,
        {
            question: "What Cities do you service ?",
            answer: `We proudly service all over California 24/7 but we always advise you to make a reservation online or over the phone for prompt and reliable service. We still take spontaneous calls of course but we advise you to make a reservation.`
        }
        ,
        {
            question: "Can i call on same day to go to LAX ? ",
            answer: `Yes. But we highly encourage you to make a reservation online or over the phone. When you have a flight to catch you need to prepare yourself ahead of time. Don’t assume last minute call.`
        }
        ,
        {
            question: "What Cities do you service ?",
            answer: `We proudly service all over California 24/7 but we always advise you to make a reservation online or over the phone for prompt and reliable service. We still take spontaneous calls of course but we advise you to make a reservation.`
        }
    ]

    const routes = [
        { name: 'Transportation service from Ventura to LAX', href: '#' },
        { name: 'Transportation service from Ventura to BOB AIRPORT', href: '#' },
        { name: 'Transportation service from Ventura to SBA', href: '#' },
        { name: 'Transportation service from Ventura to John Wayne Airport', href: '#' },
        { name: 'Transportation service from Ventura to Los Angeles', href: '#' },
        { name: 'Transportation service from Ventura to Hollywood', href: '#' },
        { name: 'Transportation service from Ventura to Burbank', href: '#' },
        { name: 'Transportation service from Ventura to Disney Land', href: '#' },
        { name: 'Transportation service from Ventura to Universal Studios', href: '#' },
        { name: 'Transportation service from Ventura to Rodeo dr Beverly Hills', href: '#' },
        { name: 'Transportation service from Ventura to San Diego', href: '#' },
        { name: 'Transportation service from Ventura to Westlake Village', href: '#' },
        { name: 'Transportation service from Ventura to Santa Monica', href: '#' },
        { name: 'Transportation service from Ventura to Holmby Hills', href: '#' },
        { name: 'Transportation service from Ventura to Malibu', href: '#' }
    ];

    return (
        <>
            <Head>
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
                />
            </Head>
            <main className="nc-PageHome relative overflow-hidden  dark:bg-neutral-900 dark:text-white">
                {/* GLASSMOPHIN */}
                <BgGlassmorphism />

                <div className="container relative space-y-16 mb-24 lg:space-y-28 lg:mb-28">
                    {/* SECTION HERO */}
                    <CitiesHeroSection className="pt-10 lg:pt-16 lg:pb-16 " />
                    {/* Ventura Botanical Gardens Section */}

                    <CitiesInfoSection
                        className="leading-6"
                        heading="Discover Los Angeles"
                        text={
                            <> <p>Los Angeles is one of the most exciting city in the World. Los Angeles is a trend-setting global metropolis with an extraordinary history and a rich cultural heritage. It’s known as the Entertainment Capital of the World and is home to renowned museums, along with 75 miles of sunny coastline. With so much to see and do, the best way to discover L.A. is by exploring L.A.’s vibrant multicultural neighborhoods. Use this virtual experience to explore the 50 hottest attractions in LA. Rosie Taxi Cab provides private car transportation in minutes anywhere and anytime in Los Angeles and all over California.
                            </p>

                            </>
                        }
                        image={''}

                    />

                    <>
                        {/* Mission San Buenaventura Section */}
                        <CitiesInfoSection
                            className="leading-6"
                            heading="WELCOME TO LOS ANGELES
"
                            text={
                                <p>TAKE A PEEK INSIDE OUR WONDER WORLD</p>

                            }
                            image="https://wallpapers.com/images/hd/lax-terminal-pinkish-sky-h2mkokhezigrcood.jpg"
                            imagePosition="right"

                        />

                        {/* Ventura Pier Section */}
                        <CitiesInfoSection
                            className="leading-6"
                            heading="Los Angeles International Airport LAX"
                            text={
                                <>
                                    <p>PLANNING YOUR NEXT LAX TRIP LET US ANSWER YOUR QUESTIONS!</p>

                                     <p className="mt-5">
                                         PLANNING YOUR NEXT LAX TRIP LET US ANSWER YOUR QUESTIONS  !

                                         Finding A Reliable Taxi Cab Transportation From Pasadena to LAX Goes Through A set Of Questions As Follows :

                                         – Availability Of the Driver (s)

                                         – Your Flight’s Departure

                                         – Day / Time Of The Travel

                                         Rosie Taxi Cab Can Help You Schedule Your Next LAX Trip Ahead of Time And We Make Sure To Provide You A Reliable Taxi Service In Los Angeles. Let Our Expert Dispatch To Help You Navigate This Process. Give Us A Call For More Details.
                                     </p>
                                </>
                            }
                            image="https://ih1.redbubble.net/image.1930918086.2088/raf,360x360,075,t,fafafa:ca443f4786.jpg"
                            imagePosition="left"


                        />

                        {/* Channel Islands National Park Section */}
                        <CitiesInfoSection
                            className="leading-6"
                            heading="Discover Paradise Cove A Beach Like No Other !
"
                            text={
                                <>
                                    <p >
                                        PARADISE Cove in Malibu is a public beach in front of a privately-owned facility by the same name. The property and the restaurant  both have surfboards all around,  and the outside seating area has wooden lounge chairs, palm trees, and thatched umbrellas that almost feels Hawaiian. Paradise Cove is a perfect attraction for every type of tourist including singles, families, retirees, couples and offers the best view of the Pacific Coast Hyw.
                                    </p>





                                </>
                            }
                            image="/images/MNLA_FilePhotos_PasadenaValley_0013_16-9.webp"
                            imagePosition="right"

                        />






                    </>

                    <TwoColumnFAQ faqItems={faqItems} />
                    <PageEndLinks routes={routes} />
                    <article className="max-w-3xl mx-auto px-4 py-8 bg-white shadow-md rounded-lg">
                        <h1 className="text-3xl font-bold text-gray-800 mb-6">How to Book a Taxi Cab in Ventura City
                            with Rosie Taxi Cab</h1>

                        <p className="text-gray-700 mb-4">
                            Looking for fast, reliable, and affordable transportation in Ventura? <strong>Rosie Taxi
                            Cab</strong> is the go-to choice for locals and travelers alike.
                            Whether you're catching a flight or exploring the city, booking a ride with <strong>Rosie
                            Taxi Cab</strong> ensures a stress-free experience with professional
                            service available <strong>24/7</strong>.
                        </p>

                        <h2 className="text-2xl font-semibold text-gray-800 mt-6 mb-3">Ventura Taxi Services Available
                            24/7</h2>
                        <p className="text-gray-700 mb-4">
                            If you're searching for a <strong>taxi near me open</strong> or <strong>taxi near my
                            location</strong>, <strong>Rosie Taxi Cab</strong> has drivers available
                            around the clock. Unlike rideshare apps that surge prices or limit availability, <strong>Rosie
                            Taxi Cab</strong> provides consistent and dependable service
                            whenever you need it. As a trusted <strong>Ventura taxi service</strong> and
                            leading <strong>cab company in Ventura</strong>, Rosie ensures safe, timely, and
                            clean transportation across the city and beyond.
                        </p>

                        <h2 className="text-2xl font-semibold text-gray-800 mt-6 mb-3">Rosie Taxi Cab to LAX, Burbank &
                            Santa Barbara Airports</h2>
                        <p className="text-gray-700 mb-4">
                            Need <strong>Ventura transportation to LAX</strong>? <strong>Rosie Taxi Cab</strong> offers
                            flat-rate airport transfers for a smooth and on-time journey.
                            Whether it’s a <strong>Ventura to LAX by taxi</strong> ride, a <strong>Taxi Ventura to
                            Burbank</strong> trip, or a ride to Santa Barbara,
                            <strong>Rosie</strong> has you covered. Their <strong>private car Ventura to airport open
                            24/7</strong> service is perfect for early morning or late-night flights.
                        </p>

                        <p className="text-gray-700 mb-3">Traveling from Ventura? Choose <strong>Rosie Taxi
                            Cab</strong> for routes like:</p>
                        <ul className="list-disc list-inside text-gray-700 mb-4">
                            <li><strong>Taxi Ventura to Burbank airport</strong></li>
                            <li><strong>Ventura taxi cab to Santa Barbara airport</strong></li>
                            <li><strong>Private transportation Ventura to airport</strong></li>
                        </ul>

                        <h2 className="text-2xl font-semibold text-gray-800 mt-6 mb-3">How to Book with Rosie Taxi
                            Cab</h2>
                        <p className="text-gray-700 mb-3">Booking your ride is simple. You can:</p>
                        <ul className="list-disc list-inside text-gray-700 mb-4">
                            <li>Call <strong>Rosie Taxi Cab</strong> directly for instant or scheduled pickups</li>
                            <li>Visit their website to reserve a <strong>Ventura taxi cab</strong> online</li>
                            <li>Search for <strong>taxi cab near Ventura</strong> or <strong>taxi near me</strong> and
                                look for Rosie in your results
                            </li>
                        </ul>

                        <p className="text-gray-700 mb-4">
                            Unlike <strong>Uber Ventura</strong> or <strong>Lyft Ventura</strong>, Rosie provides fixed
                            pricing, trained local drivers, and no hidden fees.
                            It’s the smarter choice for quality and comfort.
                        </p>

                        <h2 className="text-2xl font-semibold text-gray-800 mt-6 mb-3">Why Choose Rosie Taxi Cab?</h2>
                        <p className="text-gray-700 mb-4">
                            When you say, "<strong>I need a taxi to LAX</strong>", think Rosie. Every <strong>taxi
                            driver Ventura</strong> with Rosie is licensed, courteous,
                            and committed to getting you where you need to go—on time and with care.
                        </p>

                        <p className="text-gray-700 mb-4">
                            Whether you’re taking a short trip across town or need long-distance travel to an airport,
                            Rosie offers the best <strong>cab service in Ventura</strong>.
                            Don’t risk it with unknown companies—go with the name Ventura trusts: <strong>Rosie Taxi
                            Cab</strong>.
                        </p>

                        <p className="text-gray-800 italic">
                            Need a ride now? Book your Rosie Taxi Cab today for Ventura's most trusted taxi experience.
                        </p>
                    </article>

                </div>
            </main>

        </>

    );
}

export default PageHome;
