"use client";
import converSelectedDateToString from "@/utils/converSelectedDateToString";
import React, { useState } from "react";
import DatesRangeInput from "../DatesRangeInput";
import LocationInput from "../LocationInput";
import {log} from "next/dist/server/typescript/utils";
import StayDatesRangeInput from "../DatesRangeInput";

interface LocationResult {
    place_id: string;
    formatted_address: string;
    lat: number;
    lng: number;
}

const CarsSearchForm = () => {
    const [fieldNameShow, setFieldNameShow] = useState<
    "locationPickup" | "locationDropoff" | "dates" | null
>("locationPickup");

    const [locationInputPickUp, setLocationInputPickUp] = useState<LocationResult | null>(
        null
    );
    const [locationInputDropOff, setLocationInputDropOff] = useState<LocationResult | null>(
        null
    );

    const [startDate, setStartDate] = useState(new Date());
    const [endDate, setEndDate] = useState(new Date());

    const [dropOffLocationType, setDropOffLocationType] = useState<"different">(
        "different"
    );

    const submitCarSearchForm = async () => {
        // Ensure necessary data is present
        if (!locationInputPickUp || !locationInputDropOff || !startDate || !endDate) {
            alert("All fields are required!");
            return;
        }

        const payload = {
            pickupLocation: {
                place_id: locationInputPickUp.place_id,
                address: locationInputPickUp.formatted_address,
                lat: locationInputPickUp.lat,
                lng: locationInputPickUp.lng,
            },
            dropoffLocation: {
                place_id: locationInputDropOff.place_id,
                address: locationInputDropOff.formatted_address,
                lat: locationInputDropOff.lat,
                lng: locationInputDropOff.lng,
            },
                startDate: startDate.toISOString(),
                endDate: endDate.toISOString(),

            dropOffLocationType,
        };

        try {
            const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL;

            const response = await fetch(`${backendUrl}/summary`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(payload),
            });

            if (response.ok) {
                const data = await response.json();
                alert("Search submitted successfully!");
            } else {
                console.error("Failed to submit search:", response.status, await response.text());
                alert("Failed to submit search. Please try again.");
            }
        } catch (error) {
            console.error("Error submitting search:", error);
            alert("An error occurred. Please try again.");
        }
    };

    const renderInputLocationPickup = () => {
        const isActive = fieldNameShow === "locationPickup";
        return (
            <div
                className={`w-full bg-white dark:bg-neutral-800 dark:text-white ${
                    isActive
                        ? "rounded-2xl shadow-lg"
                        : "rounded-xl shadow-[0px_2px_2px_0px_rgba(0,0,0,0.25)]"
                }`}
            >
                {!isActive ? (
                    <button
                        className="w-full flex justify-between text-sm font-medium p-4"
                        onClick={() => setFieldNameShow("locationPickup")}
                    >
                        <span className="text-neutral-400">Pick up</span>
                        <span>{locationInputPickUp?.formatted_address || "Location"}</span>
                    </button>
                ) : (
                    <LocationInput
                        headingText="Pick up?"
                        placeholder="Pick up address, hotels, airports"
                        defaultValue={locationInputPickUp?.formatted_address || ""}
                        onChange={(value) => {
                            setLocationInputPickUp(value);
                            if (dropOffLocationType === "different") {
                                setFieldNameShow("locationDropoff");
                            } else {
                                setFieldNameShow("dates");
                            }
                        }}
                    />
                )}
            </div>
        );
    };

    const renderInputLocationDropoff = () => {
        const isActive = fieldNameShow === "locationDropoff";
        return (
            <div
                className={`w-full bg-white dark:bg-neutral-800  dark:text-white ${
                    isActive
                        ? "rounded-2xl shadow-lg"
                        : "rounded-xl shadow-[0px_2px_2px_0px_rgba(0,0,0,0.25)]"
                }`}
            >
                {!isActive ? (
                    <button
                        className="w-full flex justify-between text-sm font-medium p-4"
                        onClick={() => setFieldNameShow("locationDropoff")}
                    >
                        <span className="text-neutral-400">Drop off</span>
                        <span>{locationInputDropOff?.formatted_address || "Location"}</span>
                    </button>
                ) : (
                    <LocationInput
                        headingText="Drop off?"
                        defaultValue={locationInputDropOff?.formatted_address || ""}
                        onChange={(value) => {
                            setLocationInputDropOff(value);
                            setFieldNameShow("dates");
                        }}
                    />
                )}
            </div>
        );
    };
    const renderInputDates = () => {
        const isActive = fieldNameShow === "dates";
        const [startDate, setStartDate] = useState<Date | null>(new Date()); // Set default to today's date
        const [endDate, setEndDate] = useState<Date | null>(null);
        const [selectedTime, setSelectedTime] = useState<string>("");
      
        const handleTimeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
          setSelectedTime(e.target.value);
        };
      
        const generateTimeOptions = () => {
          const options = [];
          const now = new Date(); // Get current time
      
          // Loop for 16 intervals (15 minutes each), which gives us up to 4 hours
          for (let i = 0; i <= 16; i++) {
            // Calculate the time after 'i' intervals of 15 minutes
            const optionTime = new Date(now.getTime() + i * 15 * 60 * 1000); // 15-minute intervals
      
            // Extract the hours and minutes from the optionTime
            const hours = optionTime.getHours();
            const minutes = optionTime.getMinutes().toString().padStart(2, "0"); // Format minutes to 2 digits
      
            // Determine AM/PM
            const period = hours >= 12 ? "PM" : "AM";
      
            // Convert hours to 12-hour format
            const formattedHours = ((hours + 11) % 12) + 1; // Convert 24-hour time to 12-hour time
            options.push(`${formattedHours}:${minutes} ${period}`); // Push formatted time into options array
          }
      
          return options;
        };
      
        return (
          <div
            className={`w-full px- bg-white  dark:text-white dark:bg-neutral-800 flex justify-between items-center ${
              isActive
                ? "rounded-2xl shadow-lg"
                : "rounded-xl shadow-[0px_2px_2px_0px_rgba(0,0,0,0.25)]"
            }`}
          >
            {!isActive ? (
              <button
                className="w-full flex justify-between items-center text-sm font-medium p-4"
              >
                <span className="text-neutral-400">When</span>
                <div className="flex items-center gap-4">
                  <span
                    onClick={() => setFieldNameShow("dates")}
                    className="border py-2.5 px-6 rounded-md border-black"
                  >
                    {startDate
                      ? converSelectedDateToString([startDate, endDate])
                      : "Select Date"}
                  </span>
                  <select
                    value={selectedTime}
                    onChange={handleTimeChange}
                    className="border p-2 rounded-md pr-8 dark:bg-neutral-800 dark:border-black"
                  >
                    <option value="">Select Time</option>
                    {generateTimeOptions().map((time, idx) => (
                      <option key={idx} value={time}>
                        {time}
                      </option>
                    ))}
                  </select>
                </div>
              </button>
            ) : (
              <div className="p-4 mx-auto space-y-4  bg-white dark:bg-neutral-900 inset-0">
                <StayDatesRangeInput
                  isRange={false} // Set to true for date range
                  startDate={startDate}
                  endDate={endDate}
                  onChange={(startDate, endDate) => {
                    setStartDate(startDate); // Update parent state
                    setEndDate(endDate); // Update parent state
                  }}
                />
                <button
                  className="w-full py-2 mt-4 bg-blue-600 text-white rounded-xl"
                  onClick={() => setFieldNameShow(null)}
                >
                  Done
                </button>
              </div>
            )}
          </div>
        );
      };
      
      
      

    return (
        <div>
            <div className="w-full space-y-5">
                {renderInputLocationPickup()}
                {dropOffLocationType === "different" && renderInputLocationDropoff()}
                {renderInputDates()}
            </div>
            <button
                className="w-full py-3 mt-5 bg-blue-600 text-white rounded-xl"
                onClick={submitCarSearchForm}
            >
                Submit
            </button>
        </div>
    );
};

export default CarsSearchForm;
