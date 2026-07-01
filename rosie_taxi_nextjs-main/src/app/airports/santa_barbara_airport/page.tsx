import React from "react";
import SectionHero from "@/app/(server-components)/SectionHero";
import BgGlassmorphism from "@/components/BgGlassmorphism";
import { TaxonomyType } from "@/data/types";
import SectionSliderNewCategories from "@/components/SectionSliderNewCategories";
import SectionOurFeatures from "@/components/SectionOurFeatures";
import SectionHowItWork from "@/components/SectionHowItWork";
import SectionSliderCities from "@/new_sections/SectionSliderCities";
import InfoSection from "@/new_sections/InfoSection";
import laxImg from "@/images/airports/lax-airport.webp";
import sbaImg from "@/images/airports/santa_barbara_airport.webp";
import burbankImg from "@/images/airports/burbank_airport.webp";
import Badge from "@/shared/Badge";
import SectionFlightsSchedule from "@/new_sections/SectionFlightsSchedules";

const DEMO_CATS: TaxonomyType[] = [
  {
    id: "1",
    href: "/listing-stay-map",
    name: "New Yourk",
    taxonomy: "category",
    count: 188288,
    thumbnail:
      "https://images.pexels.com/photos/64271/queen-of-liberty-statue-of-liberty-new-york-liberty-statue-64271.jpeg?auto=compress&cs=tinysrgb&dpr=3&h=750&w=1260",
  },
  {
    id: "2",
    href: "/listing-stay-map",
    name: "Singapore",
    taxonomy: "category",
    count: 188288,
    thumbnail:
      "https://images.pexels.com/photos/7740160/pexels-photo-7740160.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260",
  },
  {
    id: "3",
    href: "/listing-stay-map",
    name: "Paris",
    taxonomy: "category",
    count: 188288,
    thumbnail:
      "https://images.pexels.com/photos/739407/pexels-photo-739407.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260",
  },
  {
    id: "4",
    href: "/listing-stay-map",
    name: "London",
    taxonomy: "category",
    count: 188288,
    thumbnail:
      "https://images.pexels.com/photos/460672/pexels-photo-460672.jpeg?auto=compress&cs=tinysrgb&dpr=3&h=750&w=1260",
  },
  {
    id: "5",
    href: "/listing-stay-map",
    name: "Tokyo",
    taxonomy: "category",
    count: 188288,
    thumbnail:
      "https://images.pexels.com/photos/4151484/pexels-photo-4151484.jpeg?auto=compress&cs=tinysrgb&dpr=3&h=750&w=1260",
  },
  {
    id: "6",
    href: "/listing-stay-map",
    name: "Maldives",
    taxonomy: "category",
    count: 188288,
    thumbnail:
      "https://images.pexels.com/photos/3250613/pexels-photo-3250613.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260",
  },
  {
    id: "7",
    href: "/listing-stay-map",
    name: "Italy",
    taxonomy: "category",
    count: 188288,
    thumbnail:
      "https://images.pexels.com/photos/7740160/pexels-photo-7740160.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260",
  },
];
const CITIES: TaxonomyType[] = [
  {
    id: "1",
    href: "/listing-stay-map",
    name: "Ventura",
    taxonomy: "category",
    count: 188288,
    thumbnail:
      "/images/cities/ventura.jpg",
  },
  {
    id: "2",
    href: "/listing-stay-map",
    name: "OJAI",
    taxonomy: "category",
    count: 188288,
    thumbnail:
        "/images/cities/ojai.webp",
  },
  {
    id: "3",
    href: "/listing-stay-map",
    name: "OXNARD",
    taxonomy: "category",
    count: 188288,
    thumbnail:
        "/images/cities/oxnard.jpg",
  },
  {
    id: "5",
    href: "/listing-stay-map",
    name: "CAMARILLO",
    taxonomy: "category",
    count: 188288,
    thumbnail:
        "/images/cities/camarillo.jpg",
  },
  {
    id: "6",
    href: "/listing-stay-map",
    name: "SANTA PAULA",
    taxonomy: "category",
    count: 188288,
    thumbnail:
        "/images/cities/santa_paula.jpg",
  },
  {
    id: "7",
    href: "/listing-stay-map",
    name: "MALIBU",
    taxonomy: "category",
    count: 188288,
    thumbnail:
        "/images/cities/malibu.jpg",
  },
];
const CITIES2: TaxonomyType[] = [
  {
    id: "1",
    href: "/listing-stay-map",
    name: "Ventura",
    taxonomy: "category",
    count: 188288,
    thumbnail:
      "/images/cities/ventura.jpg",
  },
  {
    id: "2",
    href: "/listing-stay-map",
    name: "OJAI",
    taxonomy: "category",
    count: 188288,
    thumbnail:
        "/images/cities/ojai.webp",
  },
  {
    id: "3",
    href: "/listing-stay-map",
    name: "OXNARD",
    taxonomy: "category",
    count: 188288,
    thumbnail:
        "/images/cities/oxnard.jpg",
  },
  {
    id: "5",
    href: "/listing-stay-map",
    name: "CAMARILLO",
    taxonomy: "category",
    count: 188288,
    thumbnail:
        "/images/cities/camarillo.jpg",
  },
  {
    id: "6",
    href: "/listing-stay-map",
    name: "SANTA PAULA",
    taxonomy: "category",
    count: 188288,
    thumbnail:
        "/images/cities/santa_paula.jpg",
  },
  {
    id: "7",
    href: "/listing-stay-map",
    name: "MALIBU",
    taxonomy: "category",
    count: 188288,
    thumbnail:
        "/images/cities/malibu.jpg",
  },
];

const DEMO_CATS_2: TaxonomyType[] = [
  {
    id: "1",
    href: "/listing-stay-map",
    name: "Enjoy the great cold",
    taxonomy: "category",
    count: 188288,
    thumbnail:
      "https://images.pexels.com/photos/5764100/pexels-photo-5764100.jpeg?auto=compress&cs=tinysrgb&dpr=3&h=750&w=1260",
  },
  {
    id: "2",
    href: "/listing-stay-map",
    name: "Sleep in a floating way",
    taxonomy: "category",
    count: 188288,
    thumbnail:
      "https://images.pexels.com/photos/2869499/pexels-photo-2869499.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260",
  },
  {
    id: "3",
    href: "/listing-stay-map",
    name: "In the billionaire's house",
    taxonomy: "category",
    count: 188288,
    thumbnail:
      "https://images.pexels.com/photos/7031413/pexels-photo-7031413.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260",
  },
  {
    id: "4",
    href: "/listing-stay-map",
    name: "Cool in the deep forest",
    taxonomy: "category",
    count: 188288,
    thumbnail:
      "https://images.pexels.com/photos/247532/pexels-photo-247532.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260",
  },
  {
    id: "5",
    href: "/listing-stay-map",
    name: "In the billionaire's house",
    taxonomy: "category",
    count: 188288,
    thumbnail:
      "https://images.pexels.com/photos/7031413/pexels-photo-7031413.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260",
  },
  {
    id: "6",
    href: "/listing-stay-map",
    name: "In the billionaire's house",
    taxonomy: "category",
    count: 188288,
    thumbnail:
      "https://images.pexels.com/photos/9828170/pexels-photo-9828170.jpeg?auto=compress&cs=tinysrgb&w=1600&lazy=load",
  },
  {
    id: "7",
    href: "/listing-stay-map",
    name: "Cool in the deep forest",
    taxonomy: "category",
    count: 188288,
    thumbnail:
      "https://images.pexels.com/photos/247532/pexels-photo-247532.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260",
  },
];

function PageHome() {
  return (
    <main className="nc-PageHome relative overflow-hidden">
      {/* GLASSMOPHIN */}
      <BgGlassmorphism />

      <div className="container relative space-y-24 mb-24 lg:space-y-28 lg:mb-28">
        {/* SECTION HERO */}
        <SectionHero className="pt-10 lg:pt-16 lg:pb-16" />

        {/* SECTION 1 */}
        <SectionSliderNewCategories categories={CITIES} />
        <SectionSliderCities categories={CITIES} />

        <SectionOurFeatures />

        <SectionHowItWork />

        <InfoSection
            heading="Los Angeles International Airport LAX"
            text={
              <>
                <p>Finding a reliable taxi cab transportation from Ventura to LAX goes through a set of questions as
                  follows:</p>

                <ul className="space-y-4 mt-10">
                  <li className="flex items-center space-x-4">
                    <Badge name="01"/>
                    <span className="font-medium text-neutral-700 dark:text-neutral-300">
                      Availability of the Driver(s)
                    </span>
                  </li>
                  <li className="flex items-center space-x-4">
                    <Badge name="02"/>
                    <span className="font-medium text-neutral-700 dark:text-neutral-300">
                      Your Flight’s Departure
                    </span>
                  </li>
                  <li className="flex items-center space-x-4">
                    <Badge name="03"/>
                    <span className="font-medium text-neutral-700 dark:text-neutral-300">
                     Day / Time of the Travel
                    </span>
                  </li>

                </ul>
                <p className="mt-5">
                  Rosie Taxi Cab can help you schedule your next LAX trip ahead of time, ensuring a reliable taxi
                  service in Ventura and surrounding areas.
                  Let our expert dispatch help you navigate this process. Give us a call for more details.
                </p>
              </>
            }
            image={laxImg}
            imagePosition="right"
            buttons={[
              { url: "los_angeles?from=los+angeles", text: "Pick me from Here" },
              { url: "los_angeles?to=los+angeles", text: "Drop me here" },
            ]}
        />
        <InfoSection
            heading="Burbank Hope Airport BOB"
            imagePosition="left"

            text={
              <>
                <p className="mt-5">
                  Rosie Taxi Cab Can Help You Schedule Your Next Burbank Airport Trip Ahead of Time. Using Our Taxi Cab Service Is Guaranteed adn We Encourage Our Customers To Reserve A Cab Rather Calling Last Minute To The Airport. From Our End, We Make Sure To Provide You A Reliable Taxi Service In Ventura And Surrounding Areas.  Give Us A Call And Let Our Expert Dispatch To Help You Navigate This Process.  </p>
              </>
            }
            image={burbankImg}
            buttons={[
              { url: "los_angeles?from=burbank+airport", text: "Pick me from Here" },
              { url: "los_angeles?to=burbank+airport", text: "Drop me here" },
            ]}
        />
        <InfoSection
            heading="Santa Barbara Airport SBA"
            imagePosition="right"
            text={
              <>
                <p className="mt-5">
                  Rosie Taxi Cab Can Help You Schedule Your Next Santa Barbara Airport Trip Ahead of Time And We Make Sure To Provide You A Reliable Taxi Service In Ventura And Surrounding Areas. Let Our Expert Dispatch To Help You Navigate This Process. Give  Us A Call For More Details.
                </p>
                </>
            }
            image={burbankImg}
            buttons={[
              { url: "los_angeles?from=santa+barbara+airport", text: "Pick me from Here" },
              { url: "los_angeles?to=santa+barbara+airport", text: "Drop me here" },
            ]}
        />

        <SectionFlightsSchedule />

        <SectionSliderNewCategories
          heading="Explore by types of stays"
          subHeading="Explore houses based on 10 types of stays"
          categoryCardType="card5"
          itemPerRow={5}
        />


      </div>
    </main>
  );
}

export default PageHome;
