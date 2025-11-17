"use client";

import React, { useState } from "react";
import { IoClose, IoSearchSharp, IoMenu } from "react-icons/io5";

function NavbarMobile() {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpen = () => setIsOpen(true);
  const handleClose = () => setIsOpen(false);

  return (
    <>
      <div className="md:hidden flex justify-between items-center p-4">
        <button onClick={handleOpen}>
          <IoMenu size={20} />
        </button>
      </div>
      <div
        className={`fixed top-0 left-0 h-screen w-1/2 bg-white border-r border-gray-200 text-gray-500 transform transition-transform duration-300 md:hidden ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="border-b border-gray-200">
          <div className="m-4 flex">
            <div className="grow">AEON</div>
            <div className="flex justify-center items-center mx-1">
              <IoSearchSharp size={20} />
            </div>
            <div
              className="flex justify-center items-center mx-1"
              onClick={handleClose}
            >
              <IoClose size={20} />
            </div>
          </div>
        </div>
        <div className="m-4">
          <div className="my-6">
            <a href="/login">Login</a>
          </div>
          <div className="my-6">
            <a href="#">Showcase</a>
          </div>
          <div className="my-6">
            <a href="#">Docs</a>
          </div>
          <div className="my-6">
            <a href="#">Blog</a>
          </div>
          <div className="my-6">
            <a href="#">Analytics</a>
          </div>
          <div className="my-6">
            <a href="#">Templates</a>
          </div>
          <div className="my-6">
            <a href="#">Enterprise</a>
          </div>
        </div>
      </div>
    </>
  );
}

export default NavbarMobile;
