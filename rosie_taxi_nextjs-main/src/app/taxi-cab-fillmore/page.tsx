import React from "react";
import BgGlassmorphism from "@/components/BgGlassmorphism";
import laxImg from "@/images/airports/lax-airport.webp";
import Badge from "@/shared/Badge";
import CitiesHeroSection from "@/app/cities/CitiesHeroSection";
import CitiesInfoSection from "@/app/cities/CitiesInfoSection";
import TwoColumnFAQ from "@/components/Faq";
import PageEndLinks from "@/components/PageEndLinks";
import Head from "next/head";
import schemaData from "@/app/schema";
export async function generateMetadata() {
    return {
        title: "Fillmore Taxi Service 24/7 | Fast Airport Rides to LAX & Burbank | Rosie Taxi Cab",
        description: "Reliable Fillmore taxi service to LAX, BOB & SBA airports. Local & long-distance rides available 24/7. Save 20% on your first booking!",
        robots: "follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large",
        metadataBase: new URL('https://rosietaxicab.com'),
        alternates: {
            canonical: '/taxi-cab-fillmore/',
        },
        openGraph: {
            title: "Fillmore Taxi Service 24/7 | Fast Airport Rides to LAX & Burbank | Rosie Taxi Cab",
            description: "Most trusted taxi in Fillmore for airport transfers. Serving LAX, Burbank (BOB) & Santa Barbara (SBA) 24/7. Call (805) 258-8937 today!",
            url: 'https://rosietaxicab.com/taxi-cab-fillmore/',
            siteName: "Rosie Taxi Cab",
            locale: 'en_US',
            type: 'article',
            publishedTime: '2020-06-08T06:32:29-07:00',
            modifiedTime: '2024-07-26T11:59:32-07:00',
            images: [
                {
                    url: 'https://rosietaxicab.twic.pics/https://rosietaxicab.com/wp-content/uploads/2021/03/lax-airport-LAXBATHROOM0318.jpg',
                    secureUrl: 'https://rosietaxicab.twic.pics/https://rosietaxicab.com/wp-content/uploads/2021/03/lax-airport-LAXBATHROOM0318.jpg',
                    alt: 'Fillmore Taxi Cab Airport Service',
                },
            ],
        },
        twitter: {
            card: 'summary_large_image',
            title: "Fillmore Taxi Service 24/7 | Fast Airport Rides to LAX & Burbank | Rosie Taxi Cab",
            description: "Most trusted taxi in Fillmore for airport transfers. Serving LAX, Burbank (BOB) & Santa Barbara (SBA) 24/7. Call (805) 258-8937 today!",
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
          question: "How far is Fillmore from LAX ? ",
          answer: "The drive from Fillmore to LAX is between 1hr 30 min on weekdays and 2hr on weekends."
        },
        {
          question: "how to order a cab / private car in Fillmore ?",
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
          question: "how to find a good taxi near Fillmore CA ? ",
          answer: `You see most of the mediocre transportation companies in Fillmore are all rated 5 stars with 2 to 3 cars on board. How is it possible they can be quick and efficient ? Here’s our approach to help you understand and choose carefully a reputable taxi service in Fillmore CA : First, check the overall rating of their listing in Trip Advisor, the reputation of their reliability, the recommendations and how trustworthy the taxi or private car in the area. In nutshell, finding a reliable taxi cab near me can be tricky but don’t worry Rosie Taxi Cab is the most reliable taxi service in Ventura’s County and it is open 24/7. We’ve the experience and the technology to operate efficiently. 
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
        { name: 'Transportation service from Fillmore to LAX', href: '#' },
        { name: ' Transportation service from Fillmore to BOB AIRPORT ', href: '#' },
        { name: 'Transportation service from Fillmore to SBA', href: '#' },
        { name: 'Transportation service from Fillmore to John Wayne Airport', href: '#' },
        { name: 'Transportation service from Fillmore to Los Angeles', href: '#' },
        { name: 'Transportation service from Fillmore to Hollywood', href: '#' },
        { name: 'Transportation service from Fillmore to Burbank', href: '#' },
        { name: 'Transportation service from Fillmore to Disney Land', href: '#' },
        { name: 'Transportation service from Fillmore to Universal Studios', href: '#' },
        { name: 'Transportation service from Fillmore to Rodeo dr Beverly Hills', href: '#' },
        { name: 'Transportation service from Fillmore to San Diego', href: '#' },
        { name: 'Transportation service from Fillmore to Westlake Village', href: '#' },
        { name: 'Transportation service from Fillmore to Santa Monica', href: '#' },
        { name: 'Transportation service from Fillmore to Holmby Hills', href: '#' },
        { name: 'Transportation service from Fillmore to Malibu', href: '#' },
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
                <BgGlassmorphism />

                <div className="container relative space-y-24 mb-24 lg:space-y-28 lg:mb-28 leading-6">
                    {/* SECTION HERO */}
                    <CitiesHeroSection className="pt-10 lg:pt-16 lg:pb-16"/>


                    {<>
                        {/* Camarillo Premium Outlets Section */}
                        {/* <CitiesInfoSection
                        heading="Camarillo Premium Outlets"
                        text={
                            <>
                                <p>Camarillo Premium Outlets is a premier shopping destination featuring a wide variety of luxury and brand-name outlets at discounted prices.</p>

                                <ul className="space-y-4 mt-10">
                                    <li className="flex items-center space-x-4">
                                        <Badge name="01" />
                                        <span className="font-medium text-neutral-700 dark:text-neutral-300">
                          Home to top designer brands at discounted prices
                        </span>
                                    </li>
                                    <li className="flex items-center space-x-4">
                                        <Badge name="02" />
                                        <span className="font-medium text-neutral-700 dark:text-neutral-300">
                          A must-visit for shopping enthusiasts
                        </span>
                                    </li>
                                    <li className="flex items-center space-x-4">
                                        <Badge name="03" />
                                        <span className="font-medium text-neutral-700 dark:text-neutral-300">
                          Offers year-round sales and special promotions
                        </span>
                                    </li>
                                </ul>
                                <p className="mt-5">
                                    Whether you're after high-end fashion or everyday essentials, Camarillo Premium Outlets has something for everyone at unbeatable prices.
                                </p>
                            </>
                        }
                        image="https://i4.swiftpic.io/visitcamarillo/SfbJuaPJJuzEn44zW6uDuoM0WOx7kZEEv8v8blbrntQ=/resize:1110,1110/https://visitcamarillo.com/wp-content/uploads/2016/08/X0A8674.jpg"  // Replace with actual Camarillo Premium Outlets image URL
                        imagePosition="right"
                        buttons={[
                            { url: "camarillo_outlets?from=camarillo", text: "Visit Camarillo Premium Outlets" },
                            { url: "camarillo_outlets?to=camarillo", text: "Shop Now" },
                        ]}
                    /> */}

                        {/* Camarillo Ranch Section */}
                        {/* <CitiesInfoSection
                        heading="Camarillo Ranch"
                        text={
                            <>
                                <p>Camarillo Ranch is a historic property with a charming old-world feel, featuring beautiful gardens, a historic barn, and family-friendly activities.</p>

                                <ul className="space-y-4 mt-10">
                                    <li className="flex items-center space-x-4">
                                        <Badge name="01" />
                                        <span className="font-medium text-neutral-700 dark:text-neutral-300">
                          A preserved ranch offering tours and events
                        </span>
                                    </li>
                                    <li className="flex items-center space-x-4">
                                        <Badge name="02" />
                                        <span className="font-medium text-neutral-700 dark:text-neutral-300">
                          Perfect for photography, picnics, and history buffs
                        </span>
                                    </li>
                                    <li className="flex items-center space-x-4">
                                        <Badge name="03" />
                                        <span className="font-medium text-neutral-700 dark:text-neutral-300">
                          Features gardens, a barn, and an equestrian center
                        </span>
                                    </li>
                                </ul>
                                <p className="mt-5">
                                    Explore the rich history of the Camarillo Ranch with guided tours, outdoor events, and scenic views perfect for a relaxing day out.
                                </p>
                            </>
                        }
                        image="https://www.venturacountymuseums.org/vcm/wp-content/uploads/2016/04/The-Camarillo-Ranch-House-850.jpg"  // Replace with actual Camarillo Ranch image URL
                        imagePosition="left"
                        buttons={[
                            { url: "camarillo_ranch?from=camarillo", text: "Visit Camarillo Ranch" },
                            { url: "camarillo_ranch?to=camarillo", text: "Plan Your Visit" },
                        ]}
                    /> */}

                        {/* Adolfo Camarillo High School Section */}
                        {/* <CitiesInfoSection
                        heading="Adolfo Camarillo High School"
                        text={
                            <>
                                <p>Adolfo Camarillo High School is a well-known educational institution in the heart of Camarillo, renowned for its commitment to academics and community involvement.</p>

                                <ul className="space-y-4 mt-10">
                                    <li className="flex items-center space-x-4">
                                        <Badge name="01" />
                                        <span className="font-medium text-neutral-700 dark:text-neutral-300">
                          A leader in academic excellence and extracurricular activities
                        </span>
                                    </li>
                                    <li className="flex items-center space-x-4">
                                        <Badge name="02" />
                                        <span className="font-medium text-neutral-700 dark:text-neutral-300">
                          Hosts community events, sports, and performances
                        </span>
                                    </li>
                                    <li className="flex items-center space-x-4">
                                        <Badge name="03" />
                                        <span className="font-medium text-neutral-700 dark:text-neutral-300">
                          A center for youth engagement and empowerment
                        </span>
                                    </li>
                                </ul>
                                <p className="mt-5">
                                    Adolfo Camarillo High School is more than just an educational institution—it is a key community hub where students, families, and residents gather to celebrate school spirit and local culture.
                                </p>
                            </>
                        }
                        image="https://imagescdn.homes.com/i2/ao0T5PzPorXila3rYGuPMtk7sNJ4Hdfbr2vms0oevCw/111/adolfo-camarillo-high-school-camarillo-ca-3-schoolphoto.jpg?p=1"  // Replace with actual Adolfo Camarillo High image URL
                        imagePosition="right"
                        buttons={[
                            { url: "adolfo_camarillo_high?from=camarillo", text: "Explore the School" },
                            { url: "adolfo_camarillo_high?to=camarillo", text: "Learn More" },
                        ]}
                    /> */}

                        {/* Pleasant Valley Historical Society Section */}
                        {/* <CitiesInfoSection
                        heading="Pleasant Valley Historical Society"
                        text={
                            <>
                                <p>The Pleasant Valley Historical Society preserves the rich history of Camarillo and the surrounding areas, with exhibits, events, and educational resources for visitors of all ages.</p>

                                <ul className="space-y-4 mt-10">
                                    <li className="flex items-center space-x-4">
                                        <Badge name="01" />
                                        <span className="font-medium text-neutral-700 dark:text-neutral-300">
                          Explore local history through exhibits and artifacts
                        </span>
                                    </li>
                                    <li className="flex items-center space-x-4">
                                        <Badge name="02" />
                                        <span className="font-medium text-neutral-700 dark:text-neutral-300">
                          Hosts educational programs and community events
                        </span>
                                    </li>
                                    <li className="flex items-center space-x-4">
                                        <Badge name="03" />
                                        <span className="font-medium text-neutral-700 dark:text-neutral-300">
                          A valuable resource for history enthusiasts
                        </span>
                                    </li>
                                </ul>
                                <p className="mt-5">
                                    Discover the rich heritage of Camarillo and its people at the Pleasant Valley Historical Society, where you can explore exhibits and learn about the region’s fascinating past.
                                </p>
                            </>
                        }
                        image="https://example.com/pleasant_valley_historical_image.jpg"  // Replace with actual Pleasant Valley Historical Society image URL
                        imagePosition="left"
                        buttons={[
                            { url: "pleasant_valley_historical?from=camarillo", text: "Visit the Historical Society" },
                            { url: "pleasant_valley_historical?to=camarillo", text: "Learn About Local History" },
                        ]}
                    /> */}

                        {/* Camarillo Community Center Section */}
                        {/* <CitiesInfoSection
                        heading="Camarillo Community Center"
                        text={
                            <>
                                <p>The Camarillo Community Center is a popular venue for a wide range of events, from social gatherings and classes to recreational activities and family fun.</p>

                                <ul className="space-y-4 mt-10">
                                    <li className="flex items-center space-x-4">
                                        <Badge name="01" />
                                        <span className="font-medium text-neutral-700 dark:text-neutral-300">
                          A versatile space for community events and programs
                        </span>
                                    </li>
                                    <li className="flex items-center space-x-4">
                                        <Badge name="02" />
                                        <span className="font-medium text-neutral-700 dark:text-neutral-300">
                          Hosts a variety of cultural and recreational activities
                        </span>
                                    </li>
                                    <li className="flex items-center space-x-4">
                                        <Badge name="03" />
                                        <span className="font-medium text-neutral-700 dark:text-neutral-300">
                          Serves as a gathering place for Camarillo residents
                        </span>
                                    </li>
                                </ul>
                                <p className="mt-5">
                                    Whether you're looking for fitness classes, community meetings, or special events, the Camarillo Community Center offers something for everyone.
                                </p>
                            </>
                        }
                        image="https://images.squarespace-cdn.com/content/v1/5581d2d3e4b02b620931f85b/1434593415218-TPLK7IN77B178JRBZ6YF/PVHS_Gazebo.JPG"  // Replace with actual Camarillo Community Center image URL
                        imagePosition="right"
                        buttons={[
                            { url: "camarillo_community_center?from=camarillo", text: "Discover the Community Center" },
                            { url: "camarillo_community_center?to=camarillo", text: "Join a Program" },
                        ]}
                    /> */}
                    </>
                    }

                    <PageEndLinks routes={routes}/>
                    <TwoColumnFAQ faqItems={faqItems}/>

                    <article className="max-w-3xl mx-auto px-4 py-8 bg-white shadow-md rounded-lg">
                        <h1 className="text-3xl font-bold text-gray-800 mb-6">How to Book a Taxi Cab in Fillmore City
                            with Rosie Taxi Cab</h1>

                        <p className="text-gray-700 mb-4">
                            Need fast, reliable, and affordable transportation in Fillmore? <strong>Rosie Taxi
                            Cab</strong> is the top choice for both locals and visitors.
                            Whether you’re heading to an event, commuting, or catching a flight, booking with <strong>Rosie
                            Taxi Cab</strong> ensures a smooth and professional
                            experience—available <strong>24/7</strong>.
                        </p>

                        <h2 className="text-2xl font-semibold text-gray-800 mt-6 mb-3">Fillmore Taxi Services Available
                            24/7</h2>
                        <p className="text-gray-700 mb-4">
                            Searching for a <strong>taxi near me open</strong> or <strong>taxi cab near
                            Fillmore</strong>? <strong>Rosie Taxi Cab</strong> is always ready.
                            Unlike rideshare apps that may surge pricing or delay pickups, Rosie offers dependable,
                            flat-rate service any time of day or night.
                            As a trusted <strong>Fillmore taxi service</strong> and leading <strong>cab company in
                            Fillmore</strong>, we make every ride safe, clean, and hassle-free.
                        </p>

                        <h2 className="text-2xl font-semibold text-gray-800 mt-6 mb-3">Rosie Taxi Cab to LAX, Burbank &
                            Santa Barbara Airports</h2>
                        <p className="text-gray-700 mb-4">
                            Looking for <strong>Fillmore transportation to LAX</strong>? <strong>Rosie Taxi
                            Cab</strong> offers flat-rate airport rides for dependable and punctual service.
                            Whether you need a <strong>Fillmore to LAX by taxi</strong>, a <strong>taxi Fillmore to
                            Burbank</strong>, or a ride to Santa Barbara airport, we’ve got you covered with 24/7
                            availability.
                        </p>

                        <p className="text-gray-700 mb-3">Popular airport routes from Fillmore include:</p>
                        <ul className="list-disc list-inside text-gray-700 mb-4">
                            <li><strong>Taxi Fillmore to Burbank airport</strong></li>
                            <li><strong>Fillmore taxi cab to Santa Barbara airport</strong></li>
                            <li><strong>Private transportation Fillmore to airport</strong></li>
                        </ul>

                        <h2 className="text-2xl font-semibold text-gray-800 mt-6 mb-3">How to Book with Rosie Taxi
                            Cab</h2>
                        <p className="text-gray-700 mb-3">Booking your ride in Fillmore is easy and convenient. You
                            can:</p>
                        <ul className="list-disc list-inside text-gray-700 mb-4">
                            <li>Call <strong>Rosie Taxi Cab</strong> directly for instant or scheduled pickups</li>
                            <li>Visit our website to book your <strong>Fillmore taxi cab</strong> online</li>
                            <li>Search for <strong>taxi near Fillmore</strong> or <strong>taxi near me</strong> and
                                choose Rosie from the results
                            </li>
                        </ul>

                        <p className="text-gray-700 mb-4">
                            Unlike <strong>Uber Fillmore</strong> or <strong>Lyft Fillmore</strong>, Rosie offers
                            consistent pricing, local knowledge, and personal service with no surprises.
                        </p>

                        <h2 className="text-2xl font-semibold text-gray-800 mt-6 mb-3">Why Choose Rosie Taxi Cab?</h2>
                        <p className="text-gray-700 mb-4">
                            When you think, "<strong>I need a taxi to LAX</strong>", think Rosie. Each <strong>taxi
                            driver in Fillmore</strong> is experienced, professional,
                            and committed to getting you where you need to go—safely and on time.
                        </p>

                        <p className="text-gray-700 mb-4">
                            Whether it's a short local trip or long-distance airport transportation, Rosie provides the
                            most trusted <strong>cab service in Fillmore</strong>.
                            Skip the stress and ride with the name Fillmore relies on—<strong>Rosie Taxi Cab</strong>.
                        </p>

                        <p className="text-gray-800 italic">
                            Need a ride now? Book your Rosie Taxi Cab today for Fillmore’s most dependable and friendly
                            taxi experience.
                        </p>
                    </article>


                </div>
            </main>

        </>
    );
 }

export default PageHome;
