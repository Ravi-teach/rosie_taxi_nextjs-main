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
        title: "Taxi cab Oxnard Opens 24/7 - Save 20% Now | Rosie Taxi Cab",
        description: "Fast, reliable, and affordable taxi service in Oxnard, CA. 24/7 local and airport transportation to LAX, Burbank, and Ventura County. Book your ride now!",
        robots: "follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large",
        metadataBase: new URL('https://rosietaxicab.com'),
        alternates: {
            canonical: '/taxi-cab-oxnard/',
        },
        openGraph: {
            title: "Taxi cab Oxnard Opens 24/7 - Save 20% Now | Rosie Taxi Cab",
            description: "Going From Oxnard To LAX, BOB, SBA Is Easy Now With A Reliable Taxi Cab Based Here in Oxnard CA. Call Now (805) 258-8937 For The Best Airport Transportation Service Now And Guaranteed. We Are The Best",
            url: 'https://rosietaxicab.com/taxi-cab-oxnard/',
            siteName: "Rosie Taxi Cab",
            locale: 'en_US',
            type: 'article',
            publishedTime: '2020-06-08T06:32:29-07:00',
            modifiedTime: '2024-07-26T11:59:32-07:00',
            images: [
                {
                    url: 'https://rosietaxicab.twic.pics/https://rosietaxicab.com/wp-content/uploads/2021/03/lax-airport-LAXBATHROOM0318.jpg',
                    secureUrl: 'https://rosietaxicab.twic.pics/https://rosietaxicab.com/wp-content/uploads/2021/03/lax-airport-LAXBATHROOM0318.jpg',
                    alt: 'Taxi cab Oxnard',
                },
            ],
        },
        twitter: {
            card: 'summary_large_image',
            title: "Taxi cab Oxnard Opens 24/7 - Save 20% Now | Rosie Taxi Cab",
            description: "Going From Oxnard To LAX, BOB, SBA Is Easy Now With A Reliable Taxi Cab Based Here in Oxnard CA. Call Now (805) 258-8937 For The Best Airport Transportation Service Now And Guaranteed. We Are The Best",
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
          question: "How far is Oxnard from LAX ? ",
          answer: "The drive from Oxnard to LAX is between 1hr 30 min on weekdays and 1hr and 10 min on weekends."
        },
        {
          question: "how to order a cab / private car in Oxnard ?",
          answer: "Ordering online has became easier. First, type in your pick up and drop off location within our booking system, choose a date and time. And make a payment on check out and you’re all set. "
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
          answer: "Yes. We are the best transportation company in Oxnard’s County. It’s not an opinion. It’s a proven track record that corroborate our partnership with Lyft’s concierge to service all over CA. While old taxis take at least 30 min for a pick up we usually are there between 10-15 min.  We offer several transportation solutions such as : Airport rides, nemt, Accounts, Online Booking and Online payment, etc."
        },
        {
          question: "how to find a good taxi near Oxnard ?",
          answer: `You see most of the mediocre transportation companies in Oxnard are all rated 5 stars with 2 to 3 cars on board. How is it possible they can be quick and efficient ? Here’s our approach to help you understand and choose carefully a reputable taxi service in Oxnard CA : First, check the overall rating of their listing in Trip Advisor, the reputation of their reliability, the recommendations and how trustworthy the taxi or private car in the area. In nutshell, finding a reliable taxi cab near me can be tricky but don’t worry Rosie Taxi Cab is the most reliable taxi service in Oxnard’s County and it is open 24/7. We’ve the experience and the technology to operate efficiently. 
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
        { name: 'Transportation service from Oxnard to LAX', href: '#' },
        { name: ' Transportation service from Oxnard to BOB AIRPORT ', href: '#' },
        { name: 'Transportation service from Oxnard to SBA', href: '#' },
        { name: 'Transportation service from Oxnard to John Wayne Airport', href: '#' },
        { name: 'Transportation service from Oxnard to Los Angeles', href: '#' },
        { name: 'Transportation service from Oxnard to Hollywood', href: '#' },
        { name: 'Transportation service from Oxnard to Burbank', href: '#' },
        { name: 'Transportation service from Oxnard to Disney Land', href: '#' },
        { name: 'Transportation service from Oxnard to Universal Studios', href: '#' },
        { name: 'Transportation service from Oxnard to Rodeo dr Beverly Hills', href: '#' },
        { name: 'Transportation service from Oxnard to San Diego', href: '#' },
        { name: 'Transportation service from Oxnard to Westlake Village', href: '#' },
        { name: 'Transportation service from Oxnard to Santa Monica', href: '#' },
        { name: 'Transportation service from Oxnard to Holmby Hills', href: '#' },
        { name: 'Transportation service from Oxnard to Malibu', href: '#' },
      ]
    return (
        <>
            <Head>
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
                />
            </Head>
            <main className="nc-PageHome relative overflow-hidden dark:bg-neutral-900 dark:text-white">
                {/* GLASSMOPHIN */}
                <BgGlassmorphism/>

                <div className="container relative space-y-24 mb-24 lg:space-y-28 lg:mb-28 leading-6">
                    {/* SECTION HERO */}
                    <CitiesHeroSection className="pt-10 lg:pt-16 lg:pb-16"/>
                    <>
                        {/* Heritage Square Section */}
                        <CitiesInfoSection
                            className="leading-6"
                            heading="ROSIE TAXI CAB OXNARD OPEN 24/7"
                            text={
                                <>

                                    <ul className="space-y-4 mt-10 list-inside list-disc">
                                        <li className=" items-center space-x-4">
                                            {/* <Badge name="01" /> */}
                                            <span className="font-medium text-neutral-700 dark:text-neutral-300">

MOST RELIABLE OXNARD TAXI SERVICE
                        </span>
                                        </li>
                                        <li className=" items-center space-x-4">
                                            {/* <Badge name="02" /> */}
                                            <span className="font-medium text-neutral-700 dark:text-neutral-300">
                                        COURTEOUS DRIVER
                        </span>
                                        </li>
                                        <li className=" items-center space-x-4">
                                            {/* <Badge name="03" /> */}
                                            <span className="font-medium text-neutral-700 dark:text-neutral-300">
                                        ON DEMAND 24/7 LOCAL TAXIS OXNARD
                        </span>
                                        </li>
                                    </ul>
                                    <p className="mt-5">

                                        At Rosie Taxi Cab Oxnard, we are open 24/7 to meet your travel needs at any
                                        hour. Whether you need a quick ride across town,
                                        a late-night pickup, or an early morning airport transfer, count on us for
                                        prompt and friendly service every time!
                                    </p>


                                </>
                            }
                            image="/images/Oxnard1.webp"  // Replace with actual Heritage Square image URL
                            imagePosition="right"

                        />

                        {/* Oxnard Beach Park Section */}
                        <CitiesInfoSection
                            className="leading-6"
                            heading="Everything You Need To Know About Oxnard CA"
                            text={
                                <>
                                    <p>
                                        Oxnard is located 60 miles northwest of LAX and is 25 minutes from both Malibu
                                        and Santa Barbara. If arriving by rail, the Amtrak Pacific Surfliner stops in
                                        the heart of Downtown Oxnard at Oxnard Transit Center; the city is also home to
                                        a county-owned public airport.
                                    </p>


                                </>
                            }
                            image="/images/AA3A7A04-EDA0-4462-A27D-D160B24BFDFC.webp"  // Replace with actual Oxnard Beach Park image URL
                            imagePosition="left"
                            buttons={[
                                {url: "https://visitoxnard.com/", text: "Read More"},

                            ]}
                        />

                        {/* Channel Islands Harbor Section */}
                        <CitiesInfoSection
                            className="leading-6"
                            heading="Things To Do In Oxnard Presented To You By Rosie Taxi Cab Oxnard Open 24/7"
                            text={
                                <>
                                    <p>You can find a wide variety international restaurants, things to do, and
                                        year-round festivals including California Strawberry Festival; Oxnard Salsa
                                        Festival, annual Summer Concerts and many more. Whether coming for the pristine
                                        white sandbeaches, world-class museums,historic district or upscale
                                        shopping,choose Rosie Taxi Cab to get you around the city, and don’t forget to
                                        save more by booking online. Plan your stay at one of Oxnard’s incredible hotel
                                        properties.</p>


                                </>
                            }
                            image="/images/A3A8DFA7-2B5A-41B1-9024-6CD11C8E654E.webp"  // Replace with actual Channel Islands Harbor image URL
                            imagePosition="right"
                            buttons={[
                                {
                                    url: "https://visitoxnard.com/things-to-do/outdoor-adventure/",
                                    text: "	Things to Do In Oxnard "
                                },

                            ]}
                        />


                    </>

                    <TwoColumnFAQ faqItems={faqItems}/>
                    <PageEndLinks routes={routes}/>


                </div>
                <article className="max-w-3xl mx-auto px-4 py-8 bg-white shadow-md rounded-lg">
                    <h1 className="text-3xl font-bold text-gray-800 mb-6">Reliable Oxnard Taxi Cab Services 24/7 – Ride
                        with Rosie Taxi Cab</h1>

                    <p className="text-gray-700 mb-4">
                        Looking for dependable <strong>Oxnard taxi</strong> services? Whether you need a quick local
                        ride or <strong>Oxnard transportation to LAX</strong>,
                        <strong>Rosie Taxi Cab</strong> is your trusted choice. With professional drivers, clean
                        vehicles, and service available <strong>24/7</strong>,
                        Rosie makes getting around easy and stress-free.
                    </p>

                    <h2 className="text-2xl font-semibold text-gray-800 mt-6 mb-3">24/7 Taxi Service in Oxnard</h2>
                    <p className="text-gray-700 mb-4">
                        If you’re searching for a <strong>taxi cab near Oxnard</strong> or <strong>taxi near me
                        open</strong>, Rosie Taxi Cab is always ready.
                        Our <strong>Oxnard taxi service</strong> is available any time of day or night. Unlike <strong>Uber
                        Oxnard</strong> or
                        <strong>Lyft Oxnard</strong>, Rosie offers consistent rates, no surge pricing, and a local touch
                        from experienced
                        <strong>taxi drivers in Oxnard</strong>.
                    </p>

                    <h2 className="text-2xl font-semibold text-gray-800 mt-6 mb-3">Oxnard to LAX, Burbank & Santa
                        Barbara Airport</h2>
                    <p className="text-gray-700 mb-3">
                        Need a <strong>taxi Oxnard to airport</strong>? Whether it’s <strong>Oxnard to LAX by
                        taxi</strong> or a ride to Burbank or Santa Barbara,
                        <strong>Rosie Taxi Cab</strong> provides reliable and affordable airport transfers. We offer:
                    </p>
                    <ul className="list-disc list-inside text-gray-700 mb-4">
                        <li><strong>Oxnard transportation to LAX</strong></li>
                        <li><strong>Taxi Oxnard to Burbank</strong> or <strong>Oxnard taxi to Burbank airport</strong>
                        </li>
                        <li><strong>Oxnard taxi cab to Santa Barbara airport</strong></li>
                        <li><strong>Private car Oxnard to airport open 24/7</strong></li>
                    </ul>
                    <p className="text-gray-700 mb-4">
                        Rosie ensures you get to your flight on time with professional service and competitive pricing.
                    </p>

                    <h2 className="text-2xl font-semibold text-gray-800 mt-6 mb-3">Booking Rosie Taxi Cab</h2>
                    <p className="text-gray-700 mb-3">
                        Booking with Rosie is easy and fast:
                    </p>
                    <ul className="list-disc list-inside text-gray-700 mb-4">
                        <li>Call for immediate or scheduled service</li>
                        <li>Search for <strong>taxi near me</strong> or <strong>taxi near my location</strong> and
                            choose Rosie
                        </li>
                        <li>Reserve your <strong>Oxnard taxi cab</strong> online in just a few clicks</li>
                    </ul>

                    <p className="text-gray-700 mb-4">
                        If you're saying "<strong>I need a taxi to LAX</strong>" or searching for <strong>cabs
                        Oxnard</strong>, Rosie is your best bet.
                        We’re a trusted <strong>cab company in Oxnard</strong> offering personalized service for locals
                        and visitors alike.
                    </p>

                    <h2 className="text-2xl font-semibold text-gray-800 mt-6 mb-3">Why Choose Rosie Taxi Cab in
                        Oxnard?</h2>
                    <p className="text-gray-700 mb-4">
                        <strong>Rosie Taxi Cab</strong> stands out among all <strong>Oxnard taxis</strong> for quality,
                        reliability, and friendly service.
                        Our drivers know the area and take pride in being the most dependable <strong>taxi drivers
                        Oxnard</strong> has to offer.
                        From short city trips to long-distance airport rides, Rosie is the top choice for <strong>cab
                        service in Oxnard</strong>.
                    </p>

                    <p className="text-gray-800 italic">
                        Next time you're looking for <strong>taxis Oxnard to LAX</strong> or <strong>taxis Oxnard open
                        24/7</strong>, ride with Rosie—Oxnard’s most trusted name in transportation.
                    </p>
                </article>


            </main>

        </>

    );
}

export default PageHome;
