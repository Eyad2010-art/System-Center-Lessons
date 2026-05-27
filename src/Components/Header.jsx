"use client";

import React, { useEffect, useState } from "react";
import { RiGraduationCapFill } from "react-icons/ri";
import { IoSearch } from "react-icons/io5";

const Header = ({ search, setSearch }) => {
  const [initials, setInitials] = useState("");

  useEffect(() => {
    const currentUser = JSON.parse(
      localStorage.getItem("currentUser")
    );

    if (currentUser?.name) {
      const names = currentUser.name.split(" ");

      const firstLetter =
        names[0]?.charAt(0).toUpperCase() || "";

      const secondLetter =
        names[1]?.charAt(0).toUpperCase() || "";

      setInitials(firstLetter + secondLetter);
    }
  }, []);

  return (
    <header className="bg-white w-full p-4 shadow-md flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="bg-green-700 p-3 rounded-2xl">
          <RiGraduationCapFill
            size={30}
            className="text-white"
          />
        </div>

        <h1 className="text-2xl font-bold">
          System{" "}
          <span className="text-green-600">
            Center
          </span>{" "}
          Lessons
        </h1>
      </div>

      <div className="flex items-center bg-gray-100 px-4 py-3 rounded-xl w-[400px]">
        <IoSearch className="text-gray-500 text-xl mr-2" />

        <input
          type="text"
          placeholder="Search..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          className="bg-transparent outline-none w-full"
        />
      </div>

      <div className="w-12 h-12 rounded-full bg-green-700 text-white flex items-center justify-center text-lg font-bold">
        {initials}
      </div>
    </header>
  );
};

export default Header;
