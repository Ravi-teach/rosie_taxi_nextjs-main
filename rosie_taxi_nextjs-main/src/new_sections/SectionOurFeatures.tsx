import React, { FC } from "react";
import rightImgPng from "@/images/our-features.png";
import Image, { StaticImageData } from "next/image";
import Badge from "@/shared/Badge";

export interface SectionOurFeaturesProps {
  className?: string;
  rightImg?: StaticImageData;
  type?: "type1" | "type2";
}

const SectionOurFeatures: FC<SectionOurFeaturesProps> = ({
  className = "py-4 lg:py-14",
  rightImg = rightImgPng,
  type = "type1",
}) => {
  return (
    <div
      className={`nc-SectionOurFeatures !mt-12 !mb-8 relative flex flex-col  items-center ${
        type === "type1" ? "lg:flex-row" : "lg:flex-row-reverse"
      } ${className}`}
      data-nc-id="SectionOurFeatures"
    >
      {/* <div className="flex-grow">
        <Image src={rightImg} alt="" />
      </div> */}
      <div
        className={`max-w-2xl  flex-shrink-0 !mt-0 lg:mt-0 md:max-w-full ${
          type === "type1" ? "" : "lg:pr-16"
        }`}
      >
        <span className="uppercase text-sm text-gray-400 tracking-widest">
          Benefits
        </span>
        <h2 className="font-semibold text-4xl  !leading-main">Why Rosie Taxi? </h2>

        <ul className="space-y-6 mt-6 md:flex md:gap-20  md:items-stretch  max-w-sm md:max-w-full ">
          <li className="space-y-2 md:space-y-4 md:mt-6">
            <Badge name="Fair Pricing" />
            <span className="block text-2xl font-semibold">
              Fair Pricing for you
            </span>
            <span className="block mt-5 text-neutral-500 dark:text-neutral-300">
              We offer rides at fair prices, with no hidden fees or charges. 
            </span>
          </li>
          <li className="space-y-4">
            <Badge color="green" name="Everywhere" />
            <span className="block text-2xl  font-semibold">
              We are available for you in whole United states, in every state.
            </span>
            <span className="block mt-5 text-neutral-500 dark:text-neutral-300">
              Our services are available in all states, our cabs and taxis can serve you in all major cities and states of the united states.
            </span>
          </li>
          <li className="space-y-4">
            <Badge color="red" name="Secure" />
            <span className="block text-2xl font-semibold">
              Secure and simple
            </span>
            <span className="block mt-5 text-neutral-500 dark:text-neutral-300">
              Rosie TaxiCab makes safety of its passengers our top priority.
            </span>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default SectionOurFeatures;
