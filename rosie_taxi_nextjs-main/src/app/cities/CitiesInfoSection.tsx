import React, { FC } from "react";
import Image, {StaticImageData} from "next/image";
import clsx from "clsx";

export interface CitiesInfoSectionProps {
    className?: string;
    heading: string;
    imageClass?: string | null;
    text: string | JSX.Element;
    image: StaticImageData | string;
    buttons?: { url: string; text: string }[]; // New prop for a list of buttons
    imagePosition?: "left" | "right"; // Control the image position
}

const CitiesInfoSection: FC<CitiesInfoSectionProps> = ({
                                                           className = "",
                                                           heading,
                                                           text,
                                                           image,
                                                           buttons = [], // Default to an empty array
                                                           imageClass,
                                                           imagePosition = "right", // Default to "right"
                                                       }) => {
    const isImageLeft = imagePosition === "left";

    return (
        <div
            className={clsx(`nc-SectionSubscribe2 relative flex space-y-0  gap-3 lg:flex-row lg:items-stretch dark:text-white ${className}`,
                image && "justify-center" ,
                isImageLeft ? "flex-col" : "flex-col-reverse"
            )}
            data-nc-id="SectionSubscribe2"
            
        >
            {/* Render the image on the left if imagePosition is "left" */}
            {isImageLeft && image && (
                <div className="flex-grow  lg:mb-0 lg:mr-10">
                    {typeof image === "string" ? (
                        <img
                            alt="Section Image"
                            src={image}
                            style={{ borderRadius: "3px", objectFit:"cover"}}

                            className={"hover:scale-105 w-full   md:w-[600px] md:h-[500px] transition-transform duration-300  " + imageClass}
                        />
                    ) : (
                        <Image
                            alt="Section Image"
                            src={image}
                            style={{  borderRadius: "3px", objectFit:"cover"}}

                            className={"hover:scale-105 transition-transform duration-300  w-full  md:w-[600px] md:[h-400px] " + imageClass}
                        />
                    )}
                </div>
            )}

            <div className={clsx(` dark:text-white flex-shrink-0 flex flex-col ${image ? "lg:w-2/5" : "max-w-4xl"}`,
                !image && "mx-auto px-2"
            )}>
                
                    <div>
                        <h2 className="font-semibold text-3xl md:text-4xl">{heading}</h2>
                        <div className="block mt-5 text-neutral-700  dark:text-white">
                            {typeof text === "string"
                                ? text.split("\n").map((line, index) => (
                                    <p key={index} className="mb-2">
                                        {line}
                                    </p>
                                ))
                                : text}
                        </div>
                    </div>
                {/* Render the list of buttons */}
                {buttons.length > 0 && (
                    <div className="mt-5     text-center   grid md:grid-cols-2    gap-3">
                        {buttons.map((button, index) => (
                            <a
                                key={index}
                                href={button.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="transition flex justify-center items-center px-12 py-2 bg-black  text-white font-medium rounded-full hover:bg-gray-900 dark:hover:bg-white dark:hover:text-black" 
                            >
                                {button.text}
                            </a>
                        ))}
                    </div>
                )} 
            </div>

            {/* Render the image on the right if imagePosition is "right" */}
            {!isImageLeft && image && (
                <div className="flex-grow mt-10 lg:mt-0 lg:ml-10">
                    {typeof image === "string" ? (
                        <img
                            alt="Section Image"
                            src={image}
                            style={{ borderRadius: "3px", objectFit:"cover"}}
                            className={"hover:scale-105 transition-transform duration-300 w-full  md:w-[600px] md:h-[400px] "+ imageClass}
                        />
                    ) : (
                        <Image
                            alt="Section Image"
                            src={image}
                            style={{ borderRadius: "3px", objectFit:"cover"}}
                            className={"hover:scale-105 transition-transform duration-300 w-full   md:w-[600px] md:h-[400px]" + imageClass}
                        />
                    )}
                </div>
            )}
        </div>
    );
};

export default CitiesInfoSection;
