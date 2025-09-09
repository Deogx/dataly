import React from "react";
import { FaSquareFacebook } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa";
import { FaTwitterSquare } from "react-icons/fa";
import { FaSquareGithub } from "react-icons/fa6";


const Footer = () => {
  return (
    <footer className="bg-black text-white p-5 ">
      <div className="max-w-[1240px] py-5 px-4 flex flex-col lg:flex-row justify-between gap-7">
        <div className=" w-full ">
          <h1 className="text-green-500 text-3xl font-bold mb-3">DATALY.</h1>
          <p className="">
            Lorem, ipsum dolor sit amet consectetur elit. Id adipisicing odit
            ullam iste repellat consequatur libero reiciendis, blanditiis
            accusantium.
          </p>
          <div className="flex gap-10">
            <FaSquareFacebook />
            <FaInstagram />
            <FaTwitterSquare />
            <FaSquareGithub />
          </div>
        </div>

        <div className="flex justify-between lg:gap-20 ">
          <div className=" flex flex-col gap-3">
            <h3 className="text-gray-300">Solutions</h3>
            <p>Analytics</p>
            <p>Marketing</p>
            <p>Commerce</p>
            <p>Insights</p>
          </div>
          <div className=" flex flex-col gap-3">
            <h3 className="text-gray-300">Support</h3>
            <p>Pricing</p>
            <p>Documentation</p>
            <p>Guides</p>
            <p>API Status</p>
          </div>
          <div className=" flex flex-col gap-3">
            <h3 className="text-gray-300">Company</h3>
            <p>About</p>
            <p>Blog</p>
            <p>Jobs</p>
            <p>Press</p>
            <p>Careers</p>
          </div>
          <div className=" flex flex-col gap-3">
            <h3 className="text-gray-300">Legal</h3>
            <p>Claim</p>
            <p>Policy</p>
            <p>Terms</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
