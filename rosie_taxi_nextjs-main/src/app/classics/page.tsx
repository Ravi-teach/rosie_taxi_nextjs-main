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
        title: "Transportation service from ventura to LAX | Rosie Taxi Cab",
        description: "Reliable Ventura taxi service to LAX, Burbank & SBA airports. Local Ventura County rides available 24/7. Save 20% - Book online or call (805) 258-8937!",
        robots: "follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large",
        metadataBase: new URL('https://rosietaxicab.com'),
        alternates: {
            canonical: '/taxi-cab-ventura/',
        },
        openGraph: {
            title: "Ventura Taxi Service 24/7 | Fast LAX & Santa Barbara Airport Rides | Rosie Taxi Cab",
            description: "Top-rated Ventura taxi for airport transfers to LAX, Burbank (BOB) & Santa Barbara (SBA). Serving Ventura County 24/7. Call (805) 258-8937 now!",
            url: 'https://rosietaxicab.com/taxi-cab-ventura/',
            siteName: "Rosie Taxi Cab",
            locale: 'en_US',
            type: 'article',
            publishedTime: '2020-06-08T06:32:29-07:00',
            modifiedTime: '2024-07-26T11:59:32-07:00',
            images: [
                {
                    url: 'https://rosietaxicab.twic.pics/https://rosietaxicab.com/wp-content/uploads/2021/03/lax-airport-LAXBATHROOM0318.jpg',
                    secureUrl: 'https://rosietaxicab.twic.pics/https://rosietaxicab.com/wp-content/uploads/2021/03/lax-airport-LAXBATHROOM0318.jpg',
                    alt: 'Ventura Taxi Cab at LAX Airport',
                },
            ],
        },
        twitter: {
            card: 'summary_large_image',
            title: "Ventura Taxi Service 24/7 | Fast LAX & Santa Barbara Airport Rides | Rosie Taxi Cab",
            description: "Top-rated Ventura taxi for airport transfers to LAX, Burbank (BOB) & Santa Barbara (SBA). Serving Ventura County 24/7. Call (805) 258-8937 now!",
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
                        heading="AIRPORT TRANSFERS"
                        text={
                            <>
                                We offer you with the most comprehensive and inclusive airport transportation option affordable than airport parking. One way or round trip to/ from LAX, BOB, SBA. We offer you the choice and flexibility to schedule the ride you want. No calls, no hassle, no waiting time, we can schedule your trip via a text message, for instance. ¶ 70% of consumers like to text for a faster response according to reputation's site ¶

                            </>
                        }
                        image={''}
                        // imagePosition="right"

                    />
                    <CitiesInfoSection
                        className="leading-6"
                        heading="Ventura"
                        text={
                            <>


                                <p>#I Need A Ride #Private Car #Reliable Taxi #Ventura To LAX #Ventura CA #Oxnard #Camarillo #Port hueneme #Santa Paula #Fillmore #Thousand Oaks #Westlake Village #Malibu #Los Angeles #Beverly Hills </p>


                            </>
                        }
                        image={''}

                    />

                    <>
                        {/* Mission San Buenaventura Section */}
                        <CitiesInfoSection
                            className="leading-6"
                            heading="PREMIUM VEHICLES"
                            text={
                                    <p>
                                        Our vehicles are Eco and suitable for all your needs at an affordable budget. We leverage our resources for a better friendly environment and fast reliable transportation service. We clean our cars regularly and also check any technical errors to make your journey safe.
                                    </p>

                            }
                            image="https://wallpapers.com/images/hd/lax-terminal-pinkish-sky-h2mkokhezigrcood.jpg"
                            imagePosition="right"

                        />

                        {/* Ventura Pier Section */}
                        <CitiesInfoSection
                            className="leading-6"
                            heading="TIME MAINTENANCE"
                            text={
                                    <p>We understand the importance of time while you are on a business trip or vacation trip. We offer a short and long-distance journey maintaining your time requirement.</p>

                            }
                            image="https://ih1.redbubble.net/image.1930918086.2088/raf,360x360,075,t,fafafa:ca443f4786.jpg"
                            imagePosition="left"


                        />

                        {/* Channel Islands National Park Section */}
                        <CitiesInfoSection
                            className="leading-6"
                            heading="PROMOTING LOCAL PUBLIC LIBRARIES SINCE 1999"
                            image=""
                            text={
                                <>
                                    <p >

                                        California Public Libraries
                                    </p>
                                    <ul>
                                        <li>Los Angeles Public Library</li>
                                        <li>San Francisco Public Library</li>
                                        <li>San Diego Public Library</li>
                                        <li>Sacramento Public Library</li>
                                        <li>Oakland Public Library</li>
                                        <li>Santa Monica Public Library</li>
                                        <li>Berkeley Public Library</li>
                                        <li>Long Beach Public Library</li>
                                        <li>Pasadena Public Library</li>
                                        <li>San Jose Public Library</li>
                                        <li>Fresno County Public Library</li>
                                        <li>Orange County Public Libraries</li>
                                        <li>Santa Clara County Library District</li>
                                        <li>Alameda County Library</li>
                                        <li>San Bernardino County Library</li>
                                        <li>Riverside Public Library</li>
                                        <li>Burbank Public Library</li>
                                        <li>Glendale Public Library</li>
                                        <li>Santa Barbara Public Library</li>
                                        <li>San Mateo County Libraries</li>
                                    </ul>

                                </>
                            }

                        />

                        {/* Downtown Ventura Section */}
                        <CitiesInfoSection
                            className="leading-6"
                            heading="Taxi Service from Ventura to LAX Airport "
                            text={
                                <>
                                    <p>


                                        Rosie Taxi Cab Can Help You Schedule Your Next Santa Barbara Airport Trip Ahead of Time And We Make Sure To Provide You A Reliable Taxi Service In Ventura And Surrounding Areas. Let Our Expert Dispatch To Help You Navigate This Process. Give  Us A Call For More Details.

                                    </p>
                                    <p>

                                        Rosie Taxi Cab Provides local taxis and private car with UBER/ LYFT CONCIERGE to and from Ventura to LAX Airport.
                                        Our current Pick Up Time is between 10 to 15 min guaranteed on reservation basis
                                        Our reservation approach is very simple as follows : date/time and pick up location and drop off, and a credit / debit card on file.
                                        Keep in mind you have to be at the airport at least 2hrs prior to your flight’s departure, and 3hrs ahead of time for international flights.
                                        Our reservation system goes as first call first serve, and with a priority to Airports.
                                        We’ve a wide selection of regular cars and XL cars 6 people on demand.
                                    </p>





                                    </>
                            }
                            image="/images/SBA-5362.webp"
                            imagePosition="left"

                        />

                        {/* Ventura Botanical Gardens Section */}
                        <CitiesInfoSection
                            className="leading-6"
                            heading="Discover Ventura And Things To Do "
                            text={
                                <>
                                    <p>
                                        Ventura is a vibrant town that checks stress and pretense at the door. Its artistic culture, enduring history, and privileged locale is crazy-inviting, very much alive, and refreshingly human.
                                    </p>







                                </>
                            }
                            image="/images/1558C733-25D7-464E-9928-8EF8A1735219.webp"
                            imagePosition="right"
                            buttons={[
                                { url: "https://visitventuraca.com/to-do/", text: "Things To Do" },

                            ]}
                        />

                        <CitiesInfoSection
                            className="leading-6"
                            heading="ALL OUR SERVICES IN ONE PLACE AND ON DEMAD 24/7. OFFERING YOU A GREAT OPTION TO CHOOSE FROM : TAXI SERVICE, AIRPORT SHUTTLE, AND MEDICAL RIDES"
                            text={
                                <>


                                    <p>Rosie Taxi Cab Offers To Book Taxi Rides from Ventura And Surrounding Areas 24/7. We strive to provide top notch customer service all the time. Our priority number one is to provide a reliable taxi service anywhere and anytime in Ventura CA. Find Out Below More Of Our Services </p>


                                </>
                            }
                            image={''}

                        />

                    </>

                    <TwoColumnFAQ faqItems={faqItems} />
                    <PageEndLinks routes={routes} />
                    <article className="max-w-3xl mx-auto px-4 py-8 bg-white shadow-md rounded-lg">
                        <h1 className="text-3xl font-bold text-gray-800 mb-6">The Classics</h1>

                        <p className="text-gray-700 mb-4">Discover the most classic places to visit in California </p>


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
