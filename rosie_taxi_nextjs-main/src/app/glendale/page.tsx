import React from "react";
import BgGlassmorphism from "@/components/BgGlassmorphism";
import laxImg from "@/images/airports/lax-airport.webp";
import Badge from "@/shared/Badge";
import CitiesHeroSection from "@/app/cities/CitiesHeroSection";
import CitiesInfoSection from "@/app/cities/CitiesInfoSection";
import TwoColumnFAQ from "@/components/Faq";
import Link from "next/link";
import PageEndLinks from "@/components/PageEndLinks";


export async function generateMetadata() {
  return {
    title: "Taxi Cab Glendale 24/7 - Reliable Rides & 20% Off | Rosie Taxi Cab",
    description: "Fast & affordable taxi service in Glendale CA. Airport rides to LAX, BUR, SNA & more. Book your Glendale taxi cab now! (805) 258-8937",
    robots: "follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large",
    metadataBase: new URL('https://rosietaxicab.com'),
    alternates: {
      canonical: '/taxi-cab-glendale/',
    },
    openGraph: {
      title: "Taxi Cab Glendale 24/7 - Reliable Rides & 20% Off | Rosie Taxi Cab",
      description: "Fast & affordable taxi service in Glendale CA. Airport rides to LAX, BUR, SNA & more. Book your Glendale taxi cab now! (805) 258-8937",
      url: 'https://rosietaxicab.com/taxi-cab-glendale/',
      siteName: "Rosie Taxi Cab",
      locale: 'en_US',
      type: 'article',
      publishedTime: '2020-06-08T06:32:29-07:00',
      modifiedTime: '2024-07-26T11:59:32-07:00',
      images: [
        {
          url: 'https://rosietaxicab.twic.pics/https://rosietaxicab.com/wp-content/uploads/2021/03/lax-airport-LAXBATHROOM0318.jpg',
          secureUrl: 'https://rosietaxicab.twic.pics/https://rosietaxicab.com/wp-content/uploads/2021/03/lax-airport-LAXBATHROOM0318.jpg',
          alt: 'Taxi Cab Glendale',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: "Taxi Cab Glendale 24/7 - Reliable Rides & 20% Off | Rosie Taxi Cab",
      description: "Fast & affordable taxi service in Glendale CA. Airport rides to LAX, BUR, SNA & more. Book your Glendale taxi cab now! (805) 258-8937",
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
      question: "How far is Glendale  from LAX ? ",
      answer:
        "The drive from Pasadena to LAX is between 1hr 30 min on weekdays and 2hr on weekends.",
    },
    {
      question: "how to order a cab / private car in Glendale  ?",
      answer:
        "Ordering online has became easier. First, type in your pick up and drop off location within our booking system, choose a date and time. And make a payment on check out and you’re all set.",
    },
    {
      question: "How much is the minimun charge to lax ?",
      answer:
        "Our minimum charge to lax run from $160 to $200 depending on a lot of factors. Date and time of your travel, how many people, etc. We charge per car a flat rate that can accommodate 4 people. Now for a large party of people we usually suggest 2 cars or 1 XL Car that can fit 6 people.",
    },
    {
      question: "how long does it take to get a driver ? ",
      answer:
        "Between 10 to 15 min in the city. Now if you’re outside the city the pick up time will fluctuate depending on the distance the driver to drive to get at your location. If you order online you won’t lose your place.",
    },
    {
      question: "Does Rosie Taxi Cab Open 24/7 is the best ? ",
      answer:
        "Yes. We are the best transportation company in Ventura’s County. It’s not an opinion. It’s a proven track record that corroborate our partnership with Lyft’s concierge to service all over CA. While old taxis take at least 30 min for a pick up we usually are there between 10-15 min.  We offer several transportation solutions such as : Airport rides, nemt, Accounts, Online Booking and Online payment, etc.",
    },
    {
      question: "how to find a good taxi near Glendale  CA ? ",
      answer: `You see most of the mediocre transportation companies in Glendale  are all rated 5 stars with 2 to 3 cars on board. How is it possible they can be quick and efficient ? Here’s our approach to help you understand and choose carefully a reputable taxi service in Glendale  CA : First, check the overall rating of their listing in Trip Advisor, the reputation of their reliability, the recommendations and how trustworthy the taxi or private car in the area. In nutshell, finding a reliable taxi cab near me can be tricky but don’t worry Rosie Taxi Cab is the most reliable taxi service in Ventura’s County and it is open 24/7. We’ve the experience and the technology to operate efficiently. 
`,
    },
    {
      question: "Do you take card payment ?",
      answer: `Yes. We take all major cards. We are cashless, we work on demand, we help you design the trip you want and more affordable than the conventional taxis.`,
    },
    {
      question: "What Cities do you service ?",
      answer: `We proudly service all over California 24/7 but we always advise you to make a reservation online or over the phone for prompt and reliable service. We still take spontaneous calls of course but we advise you to make a reservation.`,
    },
    {
      question: "Can i call on same day to go to LAX ? ",
      answer: `Yes. But we highly encourage you to make a reservation online or over the phone. When you have a flight to catch you need to prepare yourself ahead of time. Don’t assume last minute call.`,
    },
    {
      question: "What Cities do you service ?",
      answer: `We proudly service all over California 24/7 but we always advise you to make a reservation online or over the phone for prompt and reliable service. We still take spontaneous calls of course but we advise you to make a reservation.`,
    },
  ];

  const routes = [
    { name: "Transportation service from Pasadena to LAX", href: "#" },
    {
      name: " Transportation service from Pasadena to BOB AIRPORT ",
      href: "#",
    },
    { name: "Transportation service from Pasadena to SBA", href: "#" },
    {
      name: "Transportation service from Pasadena to John Wayne Airport",
      href: "#",
    },
    { name: "Transportation service from Pasadena to Los Angeles", href: "#" },
    { name: "Transportation service from Pasadena to Hollywood", href: "#" },
    { name: "Transportation service from Pasadena to Burbank", href: "#" },
    { name: "Transportation service from Pasadena to Disney Land", href: "#" },
    {
      name: "Transportation service from Pasadena to Universal Studios",
      href: "#",
    },
    {
      name: "Transportation service from Pasadena to Rodeo dr Beverly Hills",
      href: "#",
    },
    { name: "Transportation service from Pasadena to San Diego", href: "#" },
    {
      name: "Transportation service from Pasadena to Westlake Village",
      href: "#",
    },
    { name: "Transportation service from Pasadena to Santa Monica", href: "#" },
    { name: "Transportation service from Pasadena to Holmby Hills", href: "#" },
    { name: "Transportation service from Pasadena to Malibu", href: "#" },
  ];

  return (
    <main className="nc-PageHome relative overflow-hidden  dark:bg-neutral-900 dark:text-white">
      {/* GLASSMOPHIN */}
      <BgGlassmorphism />

      <div className="container relative space-y-16 mb-24 lg:space-y-28 lg:mb-28">
        {/* SECTION HERO */}
        <CitiesHeroSection className="pt-10 lg:pt-16 lg:pb-16 " />

        <>
          {/* Mission San Buenaventura Section */}
          <CitiesInfoSection
            className="leading-6"
            heading="Los Angeles International Airport LAX "
            text={
              <>
                <p>
                  PLANNING YOUR NEXT LAX TRIP LET US ANSWER YOUR QUESTIONS !
                </p>
                <p className="mt-4">
                  Finding A Reliable Taxi Cab Transportation From Pasadena to
                  LAX Goes Through A set Of Questions As Follows :{" "}
                </p>

                <ul className="space-y-2 mt-6 list-disc list-inside  leading-6">
                  <li className=" items-start space-x-4">
                    {/* <Badge name="01" className="mt-1" /> */}
                    <span className=" text-neutral-700 dark:text-neutral-300">
                      – Availability Of the Driver (s)
                    </span>
                  </li>

                  <li className=" items-start space-x-4">
                    {/* <Badge name="02" className="mt-1" /> */}
                    <span className="text-neutral-700 dark:text-neutral-300">
                      – Your Flight’s Departure
                    </span>
                  </li>
                  <li className=" items-start space-x-4">
                    {/* <Badge name="03" className="mt-1" /> */}
                    <span className=" text-neutral-700 dark:text-neutral-300">
                      – Day / Time Of The Travel
                    </span>
                  </li>
                </ul>
                <p className="mt-4">
                  Rosie Taxi Cab Can Help You Schedule Your Next LAX Trip Ahead
                  of Time And We Make Sure To Provide You A Reliable Taxi
                  Service In Pasadena CA And Surrounding Areas. Let Our Expert
                  Dispatch To Help You Navigate This Process. Give Us A Call For
                  More Details.
                </p>
              </>
            }
            image="https://wallpapers.com/images/hd/lax-terminal-pinkish-sky-h2mkokhezigrcood.jpg"
            imagePosition="right"
          />

          {/* Channel Islands National Park Section */}
          <CitiesInfoSection
            className="leading-6"
            heading="Burbank Hope Airport BOB "
            text={
              <>
                <p>
                  Rosie Taxi Cab Can Help You Schedule Your Next Burbank Airport
                  Trip Ahead of Time. Using Our Taxi Cab Service Is Guaranteed
                  adn We Encourage Our Customers To Reserve A Cab Rather Calling
                  Last Minute To The Airport. From Our End, We Make Sure To
                  Provide You A Reliable Taxi Service In Glendale  And Surrounding
                  Areas. Give Us A Call And Let Our Expert Dispatch To Help You
                  Navigate This Process.
                </p>
              </>
            }
            image="/images/MNLA_FilePhotos_PasadenaValley_0013_16-9.webp"
            imagePosition="right"
          />

          {/* Downtown Glendale  Section */}
          <CitiesInfoSection
            className="leading-6"
            heading="
Long Beach Airport LGB
"
            text={
              <>
                <p>
                  Rosie Taxi Cab Can Help You Schedule Your Next Long Beach
                  Airport Trip Ahead of Time And We Make Sure To Provide You A
                  Reliable Taxi Service In Glendale CA And Surrounding Areas.
                  Let Our Expert Dispatch To Help You Navigate This Process.
                  Give Us A Call For More Details.
                </p>
              </>
            }
            image="/images/LGB-Monument-Sign.jpg"
            imagePosition="left"
          />

          {/* Glendale  Botanical Gardens Section */}

          <CitiesInfoSection
            className="leading-6"
            heading="
Things To Do In Glendale
"
            text={
              <>
                <p>
                  With historic buildings, luscious landscapes, and California
                  sunshine that provides a plethora of light, Pasadena is the
                  perfect place to escape to. Nestled at the base of the San
                  Gabriel Mountains, the city is an oasis from the hustle and
                  bustle of downtown Los Angeles, located a mere 10 miles away.
                </p>
              </>
            }
            image="/images/MONA_exterior_by_Gary_van_der_Steur-copy-2-scaled-1-800x572.jpg"
            imagePosition="right"
            buttons={[
              {
                url: "https://www.tripadvisor.com/Attractions-g32431-Activities-Glendale_California.html",
                text: "Things To Do",
              },
            ]}
          />
          <CitiesInfoSection
            className="leading-6"
            heading="
Places To Stay In Glendale
"
            text={
              <>
                <p>
                Choosing Pasadena as your home base for any trip to the Los Angeles area is a smart strategy. From here, you’ll have fast, easy access to downtown and other landmark locations such as Hollywood, Beverly Hills, and local beaches. Stay in one of our relaxing luxury hotels just a short walk from shopping, dining, museums, and theaters, or book your room at one of our intimate, affordable inns or bed & breakfasts, many of which are situated on the route of the famous Rose Parade®. Immersed in Pasadena’s urbane atmosphere, you’ll relish scenic views of the surrounding mountains and stroll among artfully maintained architectural treasures.

                </p>
              </>
            }
            image="/images/embassy-suites-los-angeles-glendale-exterior.jpg"
            imagePosition="right"
            buttons={[
              {
                url: "https://www.tripadvisor.com/Hotels-g32431-Glendale_California-Hotels.html",
                text: "Places to Stay",
              },
            ]}
          />
        </>

        <TwoColumnFAQ faqItems={faqItems} />
        <PageEndLinks routes={routes} />
      </div>
    </main>
  );
}

export default PageHome;
