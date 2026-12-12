"use client";

import Image from "next/image";
import { FiCalendar, FiChevronRight, FiClock } from "react-icons/fi";
import Link from "next/link";

import idImgData from "../../../data/eventImgData.js";
let reversedIdImgData = [...idImgData].reverse();

function EventCard({ id }: { id: number }) {
  return (
    <div className="flex flex-col xl:flex-row bg-primary-blue h-[fit-content] sm:max-h-[300px] sm:max-w-[500px]">
      <div className=" flex-col sm:flex-row rounded-lg overflow-hidden border border-white gap-6 flex bg-[#192743]">
        <div className="max-h-[300px]  sm:max-w-[100%] sm:max-h-[100%]">
          <Image
            className="max-h-[300px]  w-full object-cover hidden sm:block md:hidden"
            // src={idToImg[id]}
            src={reversedIdImgData[id]}
            alt="Image"
          />
        </div>
        <div className="flex w-full pt-0 sm:pt-6 p-6 justify-center flex-col ">
          <h3 className="font-medium text-m">Coding Competition</h3>
          <h4 className=" font-semibold sm:font-medium my-2 text-xl sm:text-xl">
            Hack 4 Community 3.0
          </h4>
          <div className="flex gap-8 text-sm">
            <div className="flex gap-2 items-center text-xl">
              <FiCalendar className="text-[#192743] bg-[white] rounded-md" />
              <p>12th August, 2021</p>
            </div>
            <div className="flex gap-2 items-center text-xl">
              <FiClock className="text-[#192743] bg-[white] rounded-md" />
              <p>12:00 PM</p>
            </div>
          </div>
          <p className="line-clamp-4 text-sm mt-3">
            Are you ready for the ultimate innovation challenge? 🤩 Hack 4
            Community is here!
          </p>
          <Link href={`/events/${id}`}>
            <button
              onClick={() => {
                console.log("button clicked");
              }}
              className={`text-white font-semibold text-sm mt-4 flex items-center  border-2 border-white px-4 py-2 rounded-lg hover:bg-white hover:text-primary-blue justify-center ml-auto`}
            >
              Know more
              <FiChevronRight />
              <FiChevronRight />
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default EventCard;
