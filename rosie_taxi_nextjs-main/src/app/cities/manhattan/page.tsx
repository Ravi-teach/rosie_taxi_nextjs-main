import React from "react";
import BgGlassmorphism from "@/components/BgGlassmorphism";
import laxImg from "@/images/airports/lax-airport.webp";
import Badge from "@/shared/Badge";
import CitiesHeroSection from "@/app/cities/CitiesHeroSection";
import CitiesInfoSection from "@/app/cities/CitiesInfoSection";
import PageEndLinks from "@/components/PageEndLinks";
import TwoColumnFAQ from "@/components/Faq";


function PageHome() {

    const faqItems = [
        {
          question: "How far is  Manhattan Beach from LAX ? ",
          answer: "The drive from  Manhattan Beach to LAX is between 1hr 30 min on weekdays and 2hr on weekends."
        },
        {
          question: "how to order a cab / private car in  Manhattan Beach ?",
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
          question: "how to find a good taxi near  Manhattan Beach CA ? ",
          answer: `You see most of the mediocre transportation companies in  Manhattan Beach are all rated 5 stars with 2 to 3 cars on board. How is it possible they can be quick and efficient ? Here’s our approach to help you understand and choose carefully a reputable taxi service in  Manhattan Beach CA : First, check the overall rating of their listing in Trip Advisor, the reputation of their reliability, the recommendations and how trustworthy the taxi or private car in the area. In nutshell, finding a reliable taxi cab near me can be tricky but don’t worry Rosie Taxi Cab is the most reliable taxi service in Ventura’s County and it is open 24/7. We’ve the experience and the technology to operate efficiently. 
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
        { name: 'Transportation service from  Manhattan Beach to LAX', href: '#' },
        { name: ' Transportation service from  Manhattan Beach to BOB AIRPORT ', href: '#' },
        { name: 'Transportation service from  Manhattan Beach to SBA', href: '#' },
        { name: 'Transportation service from  Manhattan Beach to John Wayne Airport', href: '#' },
        { name: 'Transportation service from  Manhattan Beach to Los Angeles', href: '#' },
        { name: 'Transportation service from  Manhattan Beach to Hollywood', href: '#' },
        { name: 'Transportation service from  Manhattan Beach to Burbank', href: '#' },
        { name: 'Transportation service from  Manhattan Beach to Disney Land', href: '#' },
        { name: 'Transportation service from  Manhattan Beach to Universal Studios', href: '#' },
        { name: 'Transportation service from  Manhattan Beach to Rodeo dr Beverly Hills', href: '#' },
        { name: 'Transportation service from  Manhattan Beach to San Diego', href: '#' },
        { name: 'Transportation service from  Manhattan Beach to Westlake Village', href: '#' },
        { name: 'Transportation service from  Manhattan Beach to Santa Monica', href: '#' },
        { name: 'Transportation service from  Manhattan Beach to Holmby Hills', href: '#' },
        { name: 'Transportation service from  Manhattan Beach to Malibu', href: '#' },
      ]

    return (
        <main className="nc-PageHome relative overflow-hidden dark:bg-neutral-900 dark:text-white">
            {/* GLASSMOPHIN */}
            <BgGlassmorphism />

            <div className="container relative space-y-24 mb-24 lg:space-y-28 lg:mb-28 leading-6">
                {/* SECTION HERO */}
                <CitiesHeroSection className="pt-10 lg:pt-16 lg:pb-16" />

                <>
                    {/* Camarillo Premium Outlets Section */}
                    <CitiesInfoSection
                    className="leading-6"
                        heading="Discover Manhattan And Things To Do "
                        text={
                            <>
                                <p>Downtown Manhattan Beach is sometimes to referred to as the “Pearl of the South Bay.” Founded back in the year 1912, the downtown area of the city features chic shopping opportunities, award-winning chefs and restaurants serving delicious, mouth-watering food, and stunning sunsets just steps away from a beach. There are more than 150, retailers in Downtown Manhattan Beach</p>

                         
                            </>
                        }
                        image="/images/manhattan_beach_california-1024x437.jpg.webp"  // Replace with actual Camarillo Premium Outlets image URL
                        imagePosition="right"
                        buttons={[
                            { url: "https://www.tripadvisor.com/Attraction_Review-g32678-d261449-Reviews-Manhattan_Beach-Manhattan_Beach_California.html", text: "Things To Do" },
                          
                        ]}
                    />

                    {/* Camarillo Ranch Section */}
                    <CitiesInfoSection
                    className="leading-6"
                        heading="Taxi Service from Manhattan to Los Angeles International Airport (LAX)"
                        text={
                            <>
                               

                                <ul className="space-y-3 mt-5 list-disc list-inside">
                                    <li className=" items-center space-x-4">
                                        {/* <Badge name="01" /> */}
                                        <span className="font-medium text-neutral-700 dark:text-neutral-300">
                                        Rosie Taxi Cab Provides local taxis and private car with UBER/ LYFT CONCIERGE to and from Irvine to LAX.
                        </span>
                                    </li>
                                    <li className=" items-center space-x-4">
                                        {/* <Badge name="02" /> */}
                                        <span className="font-medium text-neutral-700 dark:text-neutral-300">
                                        Our current Pick Up Time is between 10 to 15 min guaranteed on reservation basis  
                        </span>
                                    </li>
                                    <li className=" items-center space-x-4">
                                        {/* <Badge name="03" /> */}
                                        <span className="font-medium text-neutral-700 dark:text-neutral-300">
                                        Our reservation approach is very simple as follows : date/time and pick up location and drop off, and a credit / debit card on file.
                        </span>
                                    </li>
                                    <li className=" items-center space-x-4">
                                        {/* <Badge name="04" /> */}
                                        <span className="font-medium text-neutral-700 dark:text-neutral-300">
                                        Keep in mind you have to be at the airport at least 2hrs prior to your flight’s departure, and 3hrs ahead of time for international flights.  
                        </span>
                                    </li>
                                    <li className=" items-center space-x-4">
                                        {/* <Badge name="05" /> */}
                                        <span className="font-medium text-neutral-700 dark:text-neutral-300">
                                        Our reservation system goes as first call first serve, and with a priority to Airports.
                        </span>
                                    </li>
                                    <li className=" items-center space-x-4">
                                        {/* <Badge name="06" /> */}
                                        <span className="font-medium text-neutral-700 dark:text-neutral-300">
                                        We’ve a wide selection of regular cars and XL cars 6 people on demand. 
                        </span>
                                    </li>
                                </ul>
                           
                            </>
                        }
                        image="/images/WhatsApp-Image-2024-05-24-at-18.52.10_88eb18d7-800x500.jpg"  // Replace with actual Camarillo Ranch image URL
                        imagePosition="left"
                     
                    />

                    {/* Adolfo Camarillo High School Section */}
                    <CitiesInfoSection
                    className="leading-6"
                        heading="Taxi Service from Manhattan Beach to Burbank Airport (BOB)"
                        text={
                            <>
                            
                                <ul className="space-y-3 mt-5 list-inside list-disc">
                                    <li className=" items-center space-x-4">
                                        {/* <Badge name="01" /> */}
                                        <span className="font-medium text-neutral-700 dark:text-neutral-300">
                                        Rosie Taxi Cab Provides local taxis and private car with UBER/ LYFT CONCIERGE to and from Irvine to Burbank Airport.
                        </span>
                                    </li>
                                    <li className=" items-center space-x-4">
                                        {/* <Badge name="02" /> */}
                                        <span className="font-medium text-neutral-700 dark:text-neutral-300">
                                        Our current Pick Up Time is between 10 to 15 min guaranteed on reservation basis  
                        </span>
                                    </li>
                                    <li className=" items-center space-x-4">
                                        {/* <Badge name="03" /> */}
                                        <span className="font-medium text-neutral-700 dark:text-neutral-300">
                                        Our reservation approach is very simple as follows : date/time and pick up location and drop off, and a credit / debit card on file.
                        </span>
                                    </li>
                                    <li className="items-center space-x-4">
                                        {/* <Badge name="04" /> */}
                                        <span className="font-medium text-neutral-700 dark:text-neutral-300">
                                        Keep in mind you have to be at the airport at least 2hrs prior to your flight’s departure, and 3hrs ahead of time for international flights.   
                        </span>
                                    </li>
                                    <li className="items-center space-x-4">
                                        {/* <Badge name="05" /> */}
                                        <span className="font-medium text-neutral-700 dark:text-neutral-300">
                                        Our reservation system goes as first call first serve, and with a priority to Airports.
                        </span>
                                    </li>
                                    <li className="items-center space-x-4">
                                        {/* <Badge name="06" /> */}
                                        <span className="font-medium text-neutral-700 dark:text-neutral-300">
                                        We’ve a wide selection of regular cars and XL cars 6 people on demand. 
                        </span>
                                    </li>
                                </ul>
                                
                            </>
                        }
                        image="/images/MNLA_FilePhotos_PasadenaValley_0013_16-9.jpg.webp"  // Replace with actual Adolfo Camarillo High image URL
                        imagePosition="right"
                      
                    />

                    {/* Pleasant Valley Historical Society Section */}
                    <CitiesInfoSection
                        heading="Taxi Service from Manhattan Beach to John Wayne Airport (SNA)"
                        text={
                            <>
                               

                                <ul className="space-y-3 mt-5 list-inside list-disc">
                                    <li className=" items-center space-x-4 ">
                                        {/* <Badge name="01" /> */}
                                        <span className="font-medium text-neutral-700 dark:text-neutral-300">
                                        Rosie Taxi Cab Provides local taxis and private car with UBER/ LYFT CONCIERGE to and from Irvine to John Wayne Airport.
                        </span>
                                    </li>
                                    <li className=" items-center space-x-4">
                                        {/* <Badge name="02" /> */}
                                        <span className="font-medium text-neutral-700 dark:text-neutral-300">
                                        Our current Pick Up Time is between 10 to 15 min guaranteed on reservation basis  
                        </span>
                                    </li>
                                    <li className=" items-center space-x-4">
                                        {/* <Badge name="03" /> */}
                                        <span className="font-medium text-neutral-700 dark:text-neutral-300">
                                        Our reservation approach is very simple as follows : date/time and pick up location and drop off, and a credit / debit card on file.
                        </span>
                                    </li>
                                    <li className=" items-center space-x-4">
                                        {/* <Badge name="04" /> */}
                                        <span className="font-medium text-neutral-700 dark:text-neutral-300">
                                        Keep in mind you have to be at the airport at least 2hrs prior to your flight’s departure, and 3hrs ahead of time for international flights.   
                        </span>
                                    </li>
                                    <li className=" items-center space-x-4">
                                        {/* <Badge name="05" /> */}
                                        <span className="font-medium text-neutral-700 dark:text-neutral-300">
                                        Our reservation system goes as first call first serve, and with a priority to Airports.
                        </span>
                                    </li>
                                    <li className=" items-center space-x-4">
                                        {/* <Badge name="06" /> */}
                                        <span className="font-medium text-neutral-700 dark:text-neutral-300">
                                        We’ve a wide selection of regular cars and XL cars 6 people on demand. 
                        </span>
                                    </li>
                                </ul>
                               
                            </>
                        }
                        image="/images/welcome-to-jwa-scaled-1-800x533.webp"  // Replace with actual Pleasant Valley Historical Society image URL
                        imagePosition="left"
                  
                    />

                    {/* Camarillo Community Center Section */}
                    <CitiesInfoSection
                        heading="Taxi Service from Manhattan to Ontario International Airport (ONT)"
                        text={
                            <>
                                
                                <ul className="space-y-2 mt-5 list-inside list-disc">
                                    <li className=" items-center space-x-4">
                                        {/* <Badge name="01" /> */}
                                        <span className="font-medium text-neutral-700 dark:text-neutral-300">
                                        Rosie Taxi Cab Provides local taxis and private car with UBER/ LYFT CONCIERGE to and from Irvine to Ontario International Airport. 
                        </span>
                                    </li>
                                    <li className=" items-center space-x-4">
                                        {/* <Badge name="02" /> */}
                                        <span className="font-medium text-neutral-700 dark:text-neutral-300">
                                        Our current Pick Up Time is between 10 to 15 min guaranteed on reservation basis  
                        </span>
                                    </li>
                                    <li className=" items-center space-x-4">
                                        {/* <Badge name="03" /> */}
                                        <span className="font-medium text-neutral-700 dark:text-neutral-300">
                                        Our reservation approach is very simple as follows : date/time and pick up location and drop off, and a credit / debit card on file.
                        </span>
                                    </li>
                                    <li className=" items-center space-x-4">
                                        {/* <Badge name="04" /> */}
                                        <span className="font-medium text-neutral-700 dark:text-neutral-300">
                                        Keep in mind you have to be at the airport at least 2hrs prior to your flight’s departure, and 3hrs ahead of time for international flights.   
                        </span>
                                    </li>
                                    <li className=" items-center space-x-4">
                                        {/* <Badge name="05" /> */}
                                        <span className="font-medium text-neutral-700 dark:text-neutral-300">
                                        Our reservation system goes as first call first serve, and with a priority to Airports.   
                        </span>
                                    </li>
                                    <li className=" items-center space-x-4">
                                        {/* <Badge name="06" /> */}
                                        <span className="font-medium text-neutral-700 dark:text-neutral-300">
                                        We’ve a wide selection of regular cars and XL cars 6 people on demand.  
                        </span>
                                    </li>
                                </ul>
                               
                            </>
                        }
                        image="/images/Ontario-international-airport-800x600.jpg"  // Replace with actual Camarillo Community Center image URL
                        imagePosition="right"
             
                    />
                </>

                <PageEndLinks routes={routes} />
                <TwoColumnFAQ faqItems={faqItems} />
            </div>
        </main>
    );
}

export default PageHome;
