"use client";

import { MapPinIcon, MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import React, { useState, useEffect, useRef, FC } from "react";

interface LocationInputProps {
  onClick?: () => void;
  onChange?: (value: LocationResult) => void;
  className?: string;
  defaultValue?: string;
  headingText?: string;
  placeholder?: string;

}

interface LocationResult {
  place_id: string;
  formatted_address: string;
  lat: number;
  lng: number;
}

const LocationInput: FC<LocationInputProps> = ({
                                                 onChange,
                                                 className = "",
                                                 defaultValue = "",
                                                 headingText = "Where to?",
                                                 placeholder= "Search destinations"
                                               }) => {
  const [value, setValue] = useState(defaultValue);
  const [searchResults, setSearchResults] = useState<LocationResult[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setValue(defaultValue);
  }, [defaultValue]);

  useEffect(() => {
    const fetchLocations = async () => {
      if (!value) {
        setSearchResults([]);
        return;
      }
      try {
          const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL;

          const response = await fetch(`${backendUrl}/search?query=${value}`);
        const data = await response.json();
        setSearchResults(
            data.map((item: any) => ({
              place_id: item.place_id,
              formatted_address: item.formatted_address,
              lat: item.geometry.location.lat,
              lng: item.geometry.location.lng,
            }))
        );
      } catch (error) {
        console.error("Error fetching location data:", error);
      }
    };

    fetchLocations();
  }, [value]);

  const handleSelectLocation = (location: LocationResult) => {
    setValue(location.formatted_address);
    onChange?.(location);
  };

  const renderSearchResults = () => {
    if (searchResults.length === 0) {
      return <p className="text-neutral-500">No results found</p>;
    }

    return searchResults.map((result) => (
        <div
            className="py-2 flex items-center space-x-3 text-sm cursor-pointer hover:bg-neutral-100 dark:hover:bg-neutral-700"
            key={result.place_id}
            onClick={() => handleSelectLocation(result)}
        >
          <MapPinIcon className="w-5 h-5 text-neutral-500 dark:text-neutral-400" />
          <span>{result.formatted_address}</span>
        </div>
    ));
  };

  return (
      <div className={`${className}`} ref={containerRef}>
        <div className="p-5">
          <span className="block font-semibold text-xl sm:text-2xl">{headingText}</span>
          <div className="relative mt-5">
            <input
                className="block w-full bg-transparent border px-4 py-3 pr-12 border-neutral-900 dark:border-neutral-200 rounded-xl focus:ring-0 focus:outline-none text-base leading-none placeholder-neutral-500 dark:placeholder-neutral-300 truncate font-bold placeholder:truncate"
                placeholder={placeholder}
                value={value}
                onChange={(e) => setValue(e.currentTarget.value)}
                ref={inputRef}
            />
            <span className="absolute right-2.5 top-1/2 -translate-y-1/2">
            <MagnifyingGlassIcon className="w-5 h-5 text-neutral-700 dark:text-neutral-400" />
          </span>
          </div>
          <div className="mt-7">
            {value && renderSearchResults()}
          </div>
        </div>
      </div>
  );
};

export default LocationInput;
