import React from "react";
import BgGlassmorphism from "@/components/BgGlassmorphism";
import laxImg from "@/images/airports/lax-airport.webp";
import Badge from "@/shared/Badge";
import CitiesHeroSection from "@/app/cities/CitiesHeroSection";
import CitiesInfoSection from "@/app/cities/CitiesInfoSection";


function PageHome() {
    return (
        <main className="nc-PageHome relative overflow-hidden">
            {/* GLASSMOPHIN */}
            <BgGlassmorphism />

            <div className="container relative space-y-24 mb-24 lg:space-y-28 lg:mb-28">
                {/* SECTION HERO */}
                <CitiesHeroSection className="pt-10 lg:pt-16 lg:pb-16" />
                <>
                    {/* Malibu Pier Section */}
                    <CitiesInfoSection
                        heading="Malibu Pier"
                        text={
                            <>
                                <p>The Malibu Pier is an iconic landmark offering scenic views, dining, and activities right on the coast of the Pacific Ocean.</p>

                                <ul className="space-y-4 mt-10">
                                    <li className="flex items-center space-x-4">
                                        <Badge name="01" />
                                        <span className="font-medium text-neutral-700 dark:text-neutral-300">
                          A historic pier with breathtaking ocean views
                        </span>
                                    </li>
                                    <li className="flex items-center space-x-4">
                                        <Badge name="02" />
                                        <span className="font-medium text-neutral-700 dark:text-neutral-300">
                          Perfect for fishing, dining, or a leisurely stroll
                        </span>
                                    </li>
                                    <li className="flex items-center space-x-4">
                                        <Badge name="03" />
                                        <span className="font-medium text-neutral-700 dark:text-neutral-300">
                          A symbol of Malibu's rich maritime history
                        </span>
                                    </li>
                                </ul>
                                <p className="mt-5">
                                    Take a walk along the Malibu Pier for incredible views of the Pacific Ocean, enjoy fresh seafood at nearby restaurants, or try your hand at fishing from the pier.
                                </p>
                            </>
                        }
                        image="https://static1.squarespace.com/static/5a5986b2cf81e095e172ce87/5a598b9d4192024b3f658b65/5e2b4423efa4c32e8b96ce9b/1619987770757/flyingdawnmarie-malibu-pier-11-banner.jpg?format=1500w"  // Replace with actual Malibu Pier image URL
                        imagePosition="right"
                        buttons={[
                            { url: "malibu_pier?from=malibu", text: "Visit Malibu Pier" },
                            { url: "malibu_pier?to=malibu", text: "Learn More" },
                        ]}
                    />

                    {/* Getty Villa Section */}
                    <CitiesInfoSection
                        heading="Getty Villa"
                        text={
                            <>
                                <p>The Getty Villa is a museum and educational center dedicated to the arts and cultures of ancient Greece, Rome, and Etruria.</p>

                                <ul className="space-y-4 mt-10">
                                    <li className="flex items-center space-x-4">
                                        <Badge name="01" />
                                        <span className="font-medium text-neutral-700 dark:text-neutral-300">
                          A stunning museum set in a replica of an ancient Roman villa
                        </span>
                                    </li>
                                    <li className="flex items-center space-x-4">
                                        <Badge name="02" />
                                        <span className="font-medium text-neutral-700 dark:text-neutral-300">
                          Features exquisite ancient art collections and beautiful gardens
                        </span>
                                    </li>
                                    <li className="flex items-center space-x-4">
                                        <Badge name="03" />
                                        <span className="font-medium text-neutral-700 dark:text-neutral-300">
                          A tranquil place to explore history and art by the sea
                        </span>
                                    </li>
                                </ul>
                                <p className="mt-5">
                                    Discover the beauty of ancient civilizations at the Getty Villa, where you can admire rare antiquities and explore lush gardens, all set against the backdrop of the Pacific Ocean.
                                </p>
                            </>
                        }
                        image="https://i.ytimg.com/vi/Xoxcc1EPJlE/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLC33gQ9oDFPT-3eiae6897WZ_zwIA"  // Replace with actual Getty Villa image URL
                        imagePosition="left"
                        buttons={[
                            { url: "getty_villa?from=malibu", text: "Explore Getty Villa" },
                            { url: "getty_villa?to=malibu", text: "Plan Your Visit" },
                        ]}
                    />

                    {/* Malibu Beach Section */}
                    <CitiesInfoSection
                        heading="Malibu Beach"
                        text={
                            <>
                                <p>Malibu Beach is world-renowned for its stunning coastline, perfect surf, and scenic beauty.</p>

                                <ul className="space-y-4 mt-10">
                                    <li className="flex items-center space-x-4">
                                        <Badge name="01" />
                                        <span className="font-medium text-neutral-700 dark:text-neutral-300">
                          Pristine beaches and world-class surf spots
                        </span>
                                    </li>
                                    <li className="flex items-center space-x-4">
                                        <Badge name="02" />
                                        <span className="font-medium text-neutral-700 dark:text-neutral-300">
                          Ideal for sunbathing, surfing, and beach sports
                        </span>
                                    </li>
                                    <li className="flex items-center space-x-4">
                                        <Badge name="03" />
                                        <span className="font-medium text-neutral-700 dark:text-neutral-300">
                          One of California’s most famous beach destinations
                        </span>
                                    </li>
                                </ul>
                                <p className="mt-5">
                                    Whether you’re looking to catch a wave, sunbathe on the sand, or simply enjoy the stunning views, Malibu Beach offers an unforgettable coastal experience.
                                </p>
                            </>
                        }
                        image="https://i.guim.co.uk/img/media/9e82374a96f4b7f1a8203c5b1c04585798328772/0_344_5184_3110/master/5184.jpg?width=1200&quality=85&auto=format&fit=max&s=7f8add4ee6f3eeb5af5fdef1489d4269"  // Replace with actual Malibu Beach image URL
                        imagePosition="right"
                        buttons={[
                            { url: "malibu_beach?from=malibu", text: "Visit Malibu Beach" },
                            { url: "malibu_beach?to=malibu", text: "Explore More" },
                        ]}
                    />

                    {/* Malibu Creek State Park Section */}
                    <CitiesInfoSection
                        heading="Malibu Creek State Park"
                        text={
                            <>
                                <p>Malibu Creek State Park offers hiking, picnicking, and outdoor recreation with stunning views of the Santa Monica Mountains and Malibu Creek.</p>

                                <ul className="space-y-4 mt-10">
                                    <li className="flex items-center space-x-4">
                                        <Badge name="01" />
                                        <span className="font-medium text-neutral-700 dark:text-neutral-300">
                          Explore over 8,000 acres of natural beauty
                        </span>
                                    </li>
                                    <li className="flex items-center space-x-4">
                                        <Badge name="02" />
                                        <span className="font-medium text-neutral-700 dark:text-neutral-300">
                          Perfect for hiking, birdwatching, and camping
                        </span>
                                    </li>
                                    <li className="flex items-center space-x-4">
                                        <Badge name="03" />
                                        <span className="font-medium text-neutral-700 dark:text-neutral-300">
                          A hidden gem for nature lovers just outside Malibu
                        </span>
                                    </li>
                                </ul>
                                <p className="mt-5">
                                    Escape to nature at Malibu Creek State Park, a vast wilderness offering scenic hikes, peaceful picnicking spots, and spectacular views of the surrounding mountains.
                                </p>
                            </>
                        }
                        image="https://followtiffsjourney.com/wp-content/uploads/2023/12/FollowTiffsJourney_MalibuCreekStatePark_feat1200.jpg"  // Replace with actual Malibu Creek State Park image URL
                        imagePosition="left"
                        buttons={[
                            { url: "malibu_creek_state_park?from=malibu", text: "Explore Malibu Creek State Park" },
                            { url: "malibu_creek_state_park?to=malibu", text: "Get Directions" },
                        ]}
                    />

                    {/* Malibu Wine Safari Section */}

                </>
            </div>
        </main>
    );
}

export default PageHome;
