"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import UpcomingEventBox from "./upcomingEventBox";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
const UpcomingEvents = () => {
  return (
    <div className="px-4 sm:px-12 pt-24 w-full ">
      <h2 className="text-3xl md:text-4xl mb-12 text-center relative top-0 font-semibold">
        <span>Our </span>
        <span className=" text-primary-green">upcoming events</span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          // width="256"
          height="17"
          viewBox="0 0 256 17"
          fill="none"
          className="w-40 sm:w-50 md:w-64 text-center mx-auto relative top-1 -right-12"
        >
          <path
            d="M3 13.7817C3 13.7817 266.415 -10.4771 252.465 13.7817"
            stroke="#00BEBE"
            strokeWidth="5"
            strokeLinecap="round"
          />
        </svg>
      </h2>
      <div className="flex justify-center">
        <div className="w-full sm:w-4/5 max-w-7xl">
          <Swiper
            spaceBetween={30}
            centeredSlides={true}
            autoplay={{
              delay: 2500,
              disableOnInteraction: false,
            }}
            pagination={{
              clickable: true,
            }}
            navigation={true}
            modules={[Autoplay, Pagination, Navigation]}
            className="mySwiper"
          >
            <SwiperSlide className="">
              <UpcomingEventBox />
            </SwiperSlide>
            <SwiperSlide className="">
              <UpcomingEventBox />
            </SwiperSlide>
            <SwiperSlide className="">
              <UpcomingEventBox />
            </SwiperSlide>
            <SwiperSlide className="">
              <UpcomingEventBox />
            </SwiperSlide>
            <SwiperSlide className="">
              <UpcomingEventBox />
            </SwiperSlide>
          </Swiper>
        </div>
      </div>
    </div>
  );
};

export default UpcomingEvents;
