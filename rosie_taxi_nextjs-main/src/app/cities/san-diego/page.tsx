import React from "react";
import BgGlassmorphism from "@/components/BgGlassmorphism";
import laxImg from "@/images/airports/lax-airport.webp";
import Badge from "@/shared/Badge";
import CitiesHeroSection from "@/app/cities/CitiesHeroSection";
import CitiesInfoSection from "@/app/cities/CitiesInfoSection";
import TwoColumnFAQ from "@/components/Faq";
import PageEndLinks from "@/components/PageEndLinks";


function PageHome() {
    const faqItems = [
        {
          question: "How far is  San Diego from LAX ? ",
          answer: "The drive from  San Diego to LAX is between 1hr 30 min on weekdays and 2hr on weekends."
        },
        {
          question: "how to order a cab / private car in  San Diego ?",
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
          answer: "Yes. We are the best transportation company in San Diego’s County. It’s not an opinion. It’s a proven track record that corroborate our partnership with Lyft’s concierge to service all over CA. While old taxis take at least 30 min for a pick up we usually are there between 10-15 min.  We offer several transportation solutions such as : Airport rides, nemt, Accounts, Online Booking and Online payment, etc."
        },
        {
          question: "how to find a good taxi near  San Diego CA ? ",
          answer: `You see most of the mediocre transportation companies in  San Diego are all rated 5 stars with 2 to 3 cars on board. How is it possible they can be quick and efficient ? Here’s our approach to help you understand and choose carefully a reputable taxi service in  San Diego CA : First, check the overall rating of their listing in Trip Advisor, the reputation of their reliability, the recommendations and how trustworthy the taxi or private car in the area. In nutshell, finding a reliable taxi cab near me can be tricky but don’t worry Rosie Taxi Cab is the most reliable taxi service in San Diego’s County and it is open 24/7. We’ve the experience and the technology to operate efficiently. 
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
        { name: 'Transportation service from San Diego to LAX', href: '#' },
        { name: ' Transportation service from San Diego to BOB AIRPORT ', href: '#' },
        { name: 'Transportation service from San Diego to SBA', href: '#' },
        { name: 'Transportation service from San Diego to John Wayne Airport', href: '#' },
        { name: 'Transportation service from San Diego to Los Angeles', href: '#' },
        { name: 'Transportation service from San Diego to Hollywood', href: '#' },
        { name: 'Transportation service from San Diego to Burbank', href: '#' },
        { name: 'Transportation service from San Diego to Disney Land', href: '#' },
        { name: 'Transportation service from San Diego to Universal Studios', href: '#' },
        { name: 'Transportation service from San Diego to Rodeo dr Beverly Hills', href: '#' },
        { name: 'Transportation service from San Diego to San Diego', href: '#' },
        { name: 'Transportation service from San Diego to Westlake Village', href: '#' },
        { name: 'Transportation service from San Diego to Santa Monica', href: '#' },
        { name: 'Transportation service from San Diego to Holmby Hills', href: '#' },
        { name: 'Transportation service from San Diego to Malibu', href: '#' },
      ]
    return (
        <main className="nc-PageHome relative overflow-hidden dark:bg-neutral-900 dark:text-white">
            {/* GLASSMOPHIN */}
            <BgGlassmorphism />

            <div className="container relative space-y-24 mb-24 lg:space-y-28 lg:mb-28">
                {/* SECTION HERO */}
                <CitiesHeroSection className="pt-10 lg:pt-16 lg:pb-16" />

                <>
                    {/* Camarillo Premium Outlets Section */}
                    <CitiesInfoSection
                        heading="San Diego International Airport SNA"
                        text={
                            <>
                                <p>PLANNING YOUR NEXT SAN TRIP LET US ANSWER YOUR QUESTIONS  !</p>
                                <p>Finding A Reliable Taxi Cab Transportation From Pasadena to SAN Goes Through A set Of Questions As Follows : </p>

                                <ul className="space-y-2 mt-5 list-disc list-inside">
                                    <li className=" items-center space-x-4">
                                        {/* <Badge name="01" /> */}
                                        <span className="font-medium text-neutral-700 dark:text-neutral-300">
                                        Availability Of the Driver (s) 
                        </span>
                                    </li>
                                    <li className=" items-center space-x-4">
                                        {/* <Badge name="02" /> */}
                                        <span className="font-medium text-neutral-700 dark:text-neutral-300">
                                        Your Flight’s Departure                         </span>
                                    </li>
                                    <li className=" items-center space-x-4">
                                        {/* <Badge name="03" /> */}
                                        <span className="font-medium text-neutral-700 dark:text-neutral-300">
                                        Day / Time Of The Travel                        </span>
                                    </li>
                                </ul>
                                <p className="mt-5">
                                Rosie Taxi Cab Can Help You Schedule Your Next SAN Trip Ahead of Time And We Make Sure To Provide You A Reliable Taxi Service In San Diego CA And Surrounding Areas. Let Our Expert Dispatch To Help You Navigate This Process. Give Us A Call For More Details.
                                </p>
                            </>
                        }
                        image="/sna.jpg"  // Replace with actual Camarillo Premium Outlets image URL
                        imagePosition="left"
                       
                    />

                    {/* Camarillo Ranch Section */}
                    <CitiesInfoSection
                        heading="Long Beach Airport LGB"
                        text={
                            <>
                                <p>PLANNING YOUR NEXT SAN TRIP LET US ANSWER YOUR QUESTIONS  !</p>
                                <p>Finding A Reliable Taxi Cab Transportation From Pasadena to SAN Goes Through A set Of Questions As Follows : </p>

                                <ul className="space-y-2 mt-5 list-disc list-inside">
                                    <li className=" items-center space-x-4">
                                        {/* <Badge name="01" /> */}
                                        <span className="font-medium text-neutral-700 dark:text-neutral-300">
                                        Availability Of the Driver (s) 
                        </span>
                                    </li>
                                    <li className=" items-center space-x-4">
                                        {/* <Badge name="02" /> */}
                                        <span className="font-medium text-neutral-700 dark:text-neutral-300">
                                        Your Flight’s Departure 
                        </span>
                                    </li>
                                    <li className=" items-center space-x-4">
                                        {/* <Badge name="03" /> */}
                                        <span className="font-medium text-neutral-700 dark:text-neutral-300">
                                        Day / Time Of The Travel
                        </span>
                                    </li>
                                </ul>
                                <p className="mt-5">
                                Rosie Taxi Cab Can Help You Schedule Your Next SAN Trip Ahead of Time And We Make Sure To Provide You A Reliable Taxi Service In San Diego CA And Surrounding Areas. Let Our Expert Dispatch To Help You Navigate This Process. Give Us A Call For More Details.
                                </p>
                            </>
                        }
                        image="/LGB-Monument-Sign.jpg"  // Replace with actual Camarillo Ranch image URL
                        imagePosition="left"
                       
                    />

                    {/* Adolfo Camarillo High School Section */}
                    <CitiesInfoSection
                        heading="Things To Do In San Diego"
                        text={
                            <>
                                <p>There are plenty of passions to pursue in San Diego. We invite you to step outside of your comfort zone and explore new activities while you’re here. You might just find that discovering a new pursuit is an adventure in itself.</p>

                            </>
                        }
                        image="/San-Diego-CA-800x800.jpg"  // Replace with actual Adolfo Camarillo High image URL
                        imagePosition="right"
                        buttons={[
                            { url: "https://www.sandiego.org/explore.aspx", text: "Things To Do" },
                          
                        ]}
                    />

                    {/* Pleasant Valley Historical Society Section */}
                    <CitiesInfoSection
                        heading="Places To Stay In San Diego"
                        text={
                            <>
                                <p>No matter where you choose to lay your head in San Diego, you’ll find a beautiful and friendly city ready to welcome you to a true Southern California experience. There is a wide diversity of accommodations to consider depending on your trip type and your budget. You can search and filter lodging options on this site by neighborhood and by style – from La Jolla to North Inland and from lavish resorts, to budget-friendly hotels and everything in between.</p>

                            </>
                        }
                        image="https://images.prismic.io/bounce/Z07c-pbqstJ97-wv_is-san-diego-safe.jpg?auto=format%2Ccompress&w=1466&fit=crop&ar=3%3A2"  // Replace with actual Pleasant Valley Historical Society image URL
                        imagePosition="right"
                        buttons={[
                            { url: "https://www.tripadvisor.com/Hotels-g60750-San_Diego_California-Hotels.html", text: "Places to Stay" },
                          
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
