import React from "react";
import SectionHero from "@/app/(new-server-components)/SectionHero";
import BgGlassmorphism from "@/components/BgGlassmorphism";
import { TaxonomyType } from "@/data/types";
import SectionSliderNewCategories from "@/components/SectionSliderNewCategories";
import SectionOurFeatures from "@/new_sections/SectionOurFeatures";
import SectionHowItWork from "@/new_sections/SectionHowItWork";
import SectionSliderCities from "@/new_sections/SectionSliderCities";
import InfoSection from "@/new_sections/InfoSection";
import laxImg from "@/images/airports/lax-airport.webp";
import sbaImg from "@/images/airports/santa_barbara_airport.webp";
import Logo from "@/images/logo.jpg";

import burbankImg from "@/images/airports/burbank_airport.webp";
import Badge from "@/shared/Badge";
import SectionFlightsSchedule from "@/new_sections/SectionFlightsSchedules";
import Head from "next/head";
import HeroSearchForm2Mobile from "./(client-components)/(HeroSearchForm2Mobile)/HeroSearchForm2Mobile";
import CarsSearchForm from "./(client-components)/(HeroSearchForm2Mobile)/(car-search-form)/CarsSearchForm";
import Image from "next/image";
import ImageSlider from "@/components/ImageWithTextCarousel";
import TwoColumnFAQ from "@/components/Faq";
import CalenderImage from "@/images/calender.jpg";
import schemaData from "@/app/schema";
const CITIES: TaxonomyType[] = [
  {
    id: "1",
    href: "/taxi-cab-ventura",
    name: "Ventura",
    taxonomy: "category",

    thumbnail: "/images/ventura.jpg",
  },
  {
    id: "2",
    href: "/taxi-cab-ojai",
    name: "Ojai",
    taxonomy: "category",

    thumbnail: "/images/ojai.jpg",
  },
  {
    id: "3",
    href: "/taxi-cab-oxnard",
    name: "Oxnard",
    taxonomy: "category",

    thumbnail: "/images/oxnard.jpg",
  },
  {
    id: "5",
    href: "/taxi-cab-camarillo",
    name: "Camarillo",
    taxonomy: "category",

    thumbnail: "/images/camarillo.jpg",
  },
  {
    id: "6",
    href: "/taxi-cab-santa-paula",
    name: "Santa Paula",
    taxonomy: "category",

    thumbnail: "/images/santa_paula.jpg",
  },
];
const CITIES2: TaxonomyType[] = [
  {
    id: "8",
    href: "/taxi-cab-port-hueneme",
    name: "Port Hueneme",
    taxonomy: "category",

    thumbnail: "/images/port-hueneme.jpg",
  },
  {
    id: "9",
    href: "/taxi-cab-fillmore",
    name: "Fillmore",
    taxonomy: "category",

    thumbnail: "/images/Fillmore.jpeg",
  },
  {
    id: "9",
    href: "/cities/beverly-hills",
    name: "Beverly Hills",
    taxonomy: "category",

    thumbnail: "/images/1646453_orig.webp",
  },
  // {
  //   id: "6",
  //   href: "/cities/velence",
  //   name: "Velence",
  //   taxonomy: "category",
  //
  //   thumbnail:
  //       "/images/venice.jpg",
  // },
  // {
  //   id: "7",
  //   href: "/cities/malibu",
  //   name: "Malibu",
  //   taxonomy: "category",
  //
  //   thumbnail:
  //       "/images/malibu.jpg",
  // },
  {
    id: "8",
    href: "/cities/pasadena",
    name: "Pasadena",
    taxonomy: "category",

    thumbnail: "/images/pasadena-ca.jpeg",
  },

  {
    id: "9",
    href: "/cities/long-beach",
    name: "Long Beach",
    taxonomy: "category",

    thumbnail: "/images/long-beach.jpg",
  },
];

const CITIES3: TaxonomyType[] = [
  {
    id: "9",
    href: "/cities/burbank",
    name: "BurBank",
    taxonomy: "category",

    thumbnail: "/images/burbank.jpg",
  },
  {
    id: "6",
    href: "/cities/hollywood",
    name: "Hollywood",
    taxonomy: "category",

    thumbnail: "/images/hollywood.jpg",
  },
  {
    id: "7",
    href: "/cities/costa-mesa",
    name: "Costa Mesa",
    taxonomy: "category",

    thumbnail: "/images/South-Coast-12-1.jpg",
  },
  {
    id: "8",
    href: "/cities/manhattan",
    name: "Manhattan Beach",
    taxonomy: "category",

    thumbnail: "/images/manhattan_beach_california.jpg",
  },
  {
    id: "9",
    href: "/cities/hermosa-beach",
    name: "Hermosa Beach",
    taxonomy: "category",

    thumbnail: "/images/hermosa-beach.jpg",
  },
];
const CITIES4: TaxonomyType[] = [
  {
    id: "9",
    href: "/cities/new-port",
    name: "New Port Beach",
    taxonomy: "category",

    thumbnail: "/images/fashion-sland.jpeg",
  },
  {
    id: "6",
    href: "/cities/dana-point",
    name: "Dana Point",
    taxonomy: "category",

    thumbnail: "/images/DanaPointHarborView.jpg",
  },
  {
    id: "7",
    href: "/cities/irvine",
    name: "Irvine",
    taxonomy: "category",

    thumbnail: "/images/irvine.jpg",
  },
  {
    id: "7",
    href: "/cities/san-diego",
    name: "San Diego",
    taxonomy: "category",

    thumbnail: "/images/san-diego.jpg",
  },
];

export async function generateMetadata() {
  return {
    title: "Rosie Taxi Cab 24/7 | Call (805) 258-8937 Save 20% Now !",
    description: "Fast Reliable Airport Transportation. Provide Car Service To & From LAX | Local Taxi Cab Service | Ride In Minutes | All Airports in CA. Track Driver!",
    robots: "follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large",
    metadataBase: new URL('https://rosietaxicab.com'),
    alternates: {
      canonical: '/',
    },
    icons: {
      icon: [
        {
          url: '/favicon.ico',
          type: 'image/x-icon',
        },
        {
          url: '/favicon-32x32.webp',
          type: 'image/webp',
          sizes: '32x32',
        },
        {
          url: '/favicon-16x16.webp',
          type: 'image/webp',
          sizes: '16x16',
        },
      ],
    },
    openGraph: {
      title: "ROSIE TAXI CAB OPEN 24/7 | ORDER ONLINE SAVE 20% | AIRPORT TAXI CAB NEAR VENTURA CA",
      description: "ROSIE TAXI CAB OPEN 24/7 PROVIDES BOOK TO RIDES IN VENTURA, OJAI, OXNARD, CAMARILLO | CALL (805) 258-8937",
      url: 'https://rosietaxicab.com/',
      siteName: "Rosie Taxi Cab",
      locale: 'en_US',
      type: 'website',
      updatedTime: '2024-12-08T18:49:41-08:00',
      images: [
        {
          url: 'https://rosietaxicab.com/wp-content/uploads/2023/10/Los-Angeles.jpg',
          secureUrl: 'https://rosietaxicab.com/wp-content/uploads/2023/10/Los-Angeles.jpg',
          alt: 'Rosie taxi cab open 24/7 provides airport transportation',
          width: 750,
          height: 562,
          type: 'image/webp',
        },
      ],
      videos: [
        {
          url: 'https://rosietaxicab.com/wp-content/uploads/2023/10/pasadena-city-hall-california-aerial-view-down-2022-07-25-23-03-43-utc.mp4',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: "ROSIE TAXI CAB OPEN 24/7 | ORDER ONLINE SAVE 20% | AIRPORT TAXI CAB NEAR VENTURA CA",
      description: "ROSIE TAXI CAB OPEN 24/7 PROVIDES BOOK TO RIDES IN VENTURA, OJAI, OXNARD, CAMARILLO | CALL (805) 258-8937",
      images: ['https://rosietaxicab.com/wp-content/uploads/2023/10/Los-Angeles.jpg'],
      label1: 'Written by',
      data1: 'Ben',
      label2: 'Time to read',
      data2: '7 minutes',
    },
    other: {
      'og:updated_time': '2024-12-08T18:49:41-08:00',
    },
  };
}

function PageHome() {
  const faqItems = [
    {
      question: "How Long Does It Take To Go To LAX Airport?",
      answer:
        "It really depends on the day and time you will be traveling to the airport. Scheduling a ride to LAX comes with a little bit of preparation as follows: allow 2hrs before your domestic flights and 3hrs for your international flights. Book your ride at least a week before to guarantee your ride. Moreover, our booking platform can schedule you with 20% savings. ",
    },
    {
      question: "How Long It Takes To Get A Driver?",
      answer:
        "Between 10 min to 15 min max but we highly advise you to make a reservation ahead of time before your next flight. We guarantee quick pick ups and drivers, and new eco private cars. ",
    },
    {
      question: "Can I Pay Cash?",
      answer:
        "Yes, sometimes, but we prefer to use card payments. Our business model is cashless to provide you with a safe and secure reservation system model upon booking with Us.  Our reservation platform will be essential for you if you need to save on your trips. ",
    },
    {
      question:
        "Do You Provide Guaranteed Rides To The Airports ? Do you Match / Beat Prices To LAX? ",
      answer:
        "YES. Our rides are guaranteed unless a force majeure occurs outside of our control. We match/beat any local competitors price to any airports. We’re confident in our products/services and most essentially our drivers. Our new eco friendly cars are clean, comfortable, and equipped with gps. ",
    },
  ];

  const customerQuestions = [
    {
      question: "WHAT ARE YOUR HOURS OF OPERATION ?\n",
      answer:
        "\n" +
        "\n" +
        "Rosie Taxi Cab Open 24/7 To Assist You With Any Rides As Follows :\n" +
        "\n" +
        "    Airport Transfer To/From LAX; BOB; SBA. \n" +
        "\n" +
        "    Local transportation in/out Town \n" +
        "\n" +
        "    Non Emergency Medical Rides \n" +
        "\n" +
        "    Ride Share \n" +
        "\n" +
        "    Order Online Save 20%\n" +
        "\n",
    },
    {
      question: "WHAT AIRPORTS DO YOU GO TO ?",
      answer:
        "We Provide The Most Comprehensive Airport Transportation Offer To/From : Los Angeles International Airport LAX; Burbank Airport BOB; Santa Barbara Airport SBA; Long Beach Airport LGB. ",
    },
    {
      question: "\n" + "\n" + "WHAT CITIES DO YOU COVER ?\n",
      answer:
        "Ventura, Ojai, Oxnard, Camarillo, Port Hueneme, Point Mugu, Santa Paula. Fillmore, Santa Clarita, Thousand Oaks, Moorpark, Simi Valley, Westlake Village. Agoura Hills. ",
    },
    {
      question: "\n" + "\n" + "DO YOU TAKE CASH ?\n",
      answer:
        "You Can Pay Cash But For Safety Purposes And Reservations We Take All Major Cards & Apple Pay. ",
    },
    {
      question: "\n" + "\n" + "RESERVATION",
      answer:
        "\n" +
        "\n" +
        "Our Booking System Is Very Suitable For Any Of  Your Transportation Needs Local Rides, Out Of Town Rides, Airport Transfer, Nemt, Etc.\n" +
        "\n" +
        "Indeed, Making A Reservation Will Save You Between 20% to 50 % But Essentially It Will Save You A place With The Date & Time Requested.  \n",
    },
    {
      question: "\n" + "\n" + "\n" + "\n" + "WE OFFER THE BEST SERVICE !\n",
      answer:
        "\n" +
        "\n" +
        "As We Strive To Provide A Premium Airport Transportation Service, Your Comments Are Instrumentals In Helping US To Further Improve Our Service/ Business Model.",
    },
  ];


  return (
    <>
      <Head>
        <title>Rosie Taxicab | Airport Taxi Services</title>
        <meta
          name="description"
          content="Reliable taxi services for Ventura and surrounding areas including LAX, Burbank, and Santa Barbara airports."
        />
        <meta
          name="keywords"
          content="Taxi, Airport Taxi, LAX Taxi, Ventura Taxi, Reliable Taxi Service"
        />
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
        />
      </Head>

      <main className="nc-PageHome relative overflow-hidden dark:bg-neutral-900 dark:text-white">
        <div className="container relative space-y-8 mb-24 lg:space-y-28 lg:mb-28">
          <div className="my-24">
            <h1 className="text-center mb-3">Book a Taxi</h1>

            <Image
              src={Logo}
              width={300}
              height={100}
              alt="Image"
              className="mb-4 rounded mx-auto"
            />
            <HeroSearchForm2Mobile />
          </div>

          <InfoSection
            heading="TRIPS MADE BY TOP TRAVELERS"
            imagePosition="right"
            locationCode=""
            text={
              <>
                <div className="bg-white dark:bg-neutral-900 text-gray-900 p-8 rounded-xl shadow-2xl border border-gray-300 max-w-lg mx-auto transform transition-all duration-300 hover:scale-105">
                  {/* Title with Gradient Effect */}
                  <p className="text-3xl md:text-5xl font-extrabold text-center bg-clip-text text-transparent bg-gradient-to-r from-yellow-500 to-orange-500 drop-shadow-lg mb-6 ">
                    #LAX #NOW
                  </p>

                  {/* Main Message */}
                  <p className="text-2xl md:text-3xl text-center leading-relaxed font-semibold text-gray-800 dark:text-white">
                    #I Need A Ride <br />
                    <span className="font-bold text-gray-900">
                      #Private Car #Reliable Taxi #Transportation To LAX
                    </span>
                    <br />
                    <span className="text-red-500 text-xl md:text-2xl font-bold uppercase tracking-wide">
                      #Open 24/7
                    </span>
                  </p>

                  {/* Location List */}
                  <div className="mt-6">
                    <p className="text-lg md:text-xl text-center font-medium tracking-wide text-gray-600 leading-relaxed dark:text-white">
                      #Ventura #Oxnard #Camarillo #Port Hueneme #Santa Paula
                      #Fillmore <br />
                      #Thousand Oaks #Westlake Village #Malibu #Los Angeles
                      #Beverly Hills
                    </p>
                  </div>
                </div>
              </>
            }
            image={""}
          />

          <SectionOurFeatures />

          <InfoSection
            heading="Los Angeles International Airport LAX"
            locationCode="lax-airport"
            text={
              <>
                <p>
                  Finding a reliable taxi cab transportation from Ventura to LAX
                  goes through a set of questions as follows:
                </p>

                <ul className="space-y-2 mt-6 list-inside list-disc">
                  <li className="items-center space-x-4">
                    <span className="font-medium text-neutral-700 dark:text-neutral-300">
                      Availability of the Driver(s)
                    </span>
                  </li>
                  <li className="items-center space-x-4">
                    <span className="font-medium text-neutral-700 dark:text-neutral-300">
                      Your Flight's Departure
                    </span>
                  </li>
                  <li className="items-center space-x-4">
                    <span className="font-medium text-neutral-700 dark:text-neutral-300">
                      Day / Time of the Travel
                    </span>
                  </li>
                </ul>
                <p className="mt-5">
                  Rosie Taxi Cab can help you schedule your next LAX trip,
                  ensuring a reliable taxi service in Ventura and surrounding
                  areas.
                </p>
              </>
            }
            image={laxImg}
            imagePosition="right"
            buttons={[
              {
                url: "/booking",
                text: "Pick me from Here",
                locationParam: "pickup",
              },
              {
                url: "/booking",
                text: "Drop me here",
                locationParam: "dropoff",
              },
            ]}
          />

          <InfoSection
            heading="Burbank Hope Airport BOB"
            imagePosition="right"
            locationCode="burbank-airport"
            text={
              <>
                <p className="mt-5">
                  Rosie Taxi Cab Can Help You Schedule Your Next Burbank Airport
                  Trip Ahead of Time. Using Our Taxi Cab Service Is Guaranteed
                  and We Encourage Our Customers To Reserve A Cab Rather Than
                  Calling Last Minute To The Airport.
                </p>
                <p className="mt-5">
                  From Our End, We Make Sure To Provide You A Reliable Taxi
                  Service In Ventura And Surrounding Areas. Give Us A Call And
                  Let Our Expert Dispatch To Help You Navigate This Process.
                </p>
              </>
            }
            image={burbankImg}
            buttons={[
              {
                url: "/booking",
                text: "Pick me from Here",
                locationParam: "pickup",
              },
              {
                url: "/booking",
                text: "Drop me here",
                locationParam: "dropoff",
              },
            ]}
          />

          <InfoSection
            heading="Santa Barbara Airport SBA"
            imagePosition="left"
            locationCode="santa-barbara-airport"
            text={
              <>
                <p className="mt-5">
                  Rosie Taxi Cab Can Help You Schedule Your Next Santa Barbara
                  Airport Trip Ahead of Time And We Make Sure To Provide You A
                  Reliable Taxi Service In Ventura And Surrounding Areas.
                </p>
                <p className="mt-5">
                  Our expert dispatch team is always ready to help you navigate
                  the booking process with ease.Have questions? Need specific
                  arrangements? Simply give us a call, and we'll be happy to
                  provide all the details and assistance.
                </p>
                <p className="mt-5">
                  We're open 24/7 to assist you. No matter the hour, you can
                  count on us to be available when you need reliable
                  transportation.
                </p>
              </>
            }
            image={sbaImg}
            buttons={[
              {
                url: "/booking",
                text: "Pick me from Here",
                locationParam: "pickup",
              },
              {
                url: "/booking",
                text: "Drop me here",
                locationParam: "dropoff",
              },
            ]}
          />

          <InfoSection
            heading="TRIPS MADE BY TOP TRAVELERS"
            imagePosition="right"
            locationCode=""
            text={
              <>
                <p className="mt-5">
                  Discover many Top Travelers who trusted, booked, and enjoyed
                  our service. We provided them with the reservations they
                  requested to make their trips easy, enjoyable and cost
                  effective. Thank you to those travelers who reiterated our
                  company to other visitors and fellows making us the
                  TRAVELLER'S CHOICE 2023.
                </p>
              </>
            }
            image={"/images/_cea26d9e.jpg"}
            imageClass={" !h-[308px] object-contain"}
            buttons={[
              {
                url: "https://www.tripadvisor.com/Attraction_Review-g60769-d9820760-Reviews-Rosie_Taxi_Cab-Ventura_California.html",
                text: "TRIP ADVISOR",
              },
            ]}
          />

          <InfoSection
            heading="Where to Catch Your Ride When You Arrive in LAX?"
            locationCode="lax-info"
            text={
              <>
                <div
                  className={"grid grid-cols-1 md:grid-cols-3 mt-4 mb-8 gap-4"}
                >
                  <div className={"flex flex-col gap-4"}>
                    <Image
                      width={500}
                      height={500}
                      alt={"Lax Image"}
                      src={"/images/LAXit-Review-9-e1700208900586.jpg"}
                      className={"rounded-2xl"}
                    />
                    <Image
                      width={500}
                      height={500}
                      alt={"Lax Image"}
                      src={
                        "/images/LAX-TBIT-Gates-Core-LW-Yang3_for-website.jpg"
                      }
                      className={"rounded-2xl"}
                    />
                  </div>
                  <div className={"flex flex-col gap-4"}>
                    <Image
                      width={500}
                      height={500}
                      alt={"Lax Image"}
                      src={"/images/download.png"}
                      className={"rounded-2xl"}
                    />
                    <Image
                      width={500}
                      height={500}
                      alt={"Lax Image"}
                      src={"/images/LAWA-1-1K.jpg"}
                      className={"rounded-2xl"}
                    />
                    <Image
                      width={500}
                      height={500}
                      alt={"Lax Image"}
                      src={"/images/lax_dfs_duty_free.webp"}
                      className={"rounded-2xl"}
                    />
                  </div>
                  <div className={"flex flex-col gap-4"}>
                    <Image
                      width={500}
                      height={500}
                      alt={"Lax Image"}
                      src={"/images/airport-info.png"}
                      className={"rounded-2xl"}
                    />
                    <Image
                      width={500}
                      height={500}
                      alt={"Lax Image"}
                      src={
                        "/images/mwox540ipad_2_snap-pad600x600f8f8f8.u13-1.jpg"
                      }
                      className={"rounded-2xl"}
                    />
                  </div>
                </div>
              </>
            }
            image={""}
            buttons={[
              {
                url: "/lax",
                text: "LEARN HOW TO CATCH YOUR RIDE WHEN YOU LAND IN LAX",
              },
            ]}
          />

          <ImageSlider />
          <TwoColumnFAQ
            faqItems={faqItems}
            title={"TOP QUESTIONS ABOUT LAX !"}
            subTitle={
              "USEFUL INFORMATION TO HELP YOU SCHEDULE YOUR NEXT AIRPORT TRANSFER\n"
            }
          />

          <TwoColumnFAQ
            faqItems={customerQuestions}
            title={"QUESTIONS CURATED BY THE LIKES OF OUR CUSTOMERS "}
          />
        </div>
      </main>
    </>
  );
}

export default PageHome;
