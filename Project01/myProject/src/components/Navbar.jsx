import { useState, useEffect } from "react";
import { FaMoon, FaSun, FaSearch } from "react-icons/fa";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [darkMode, setDarkMode] = useState(false);
  const [showMobileSearch, setShowMobileSearch] = useState(false);
  const [selectedSeries, setSelectedSeries] = useState("Series");
  const [selectedRegion, setSelectedRegion] = useState("Region");

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  const toggleDropdown = (menu) => {
    setOpenDropdown((prev) => (prev === menu ? null : menu));
  };

  const handleSeriesSelect = (item) => {
    setSelectedSeries(item);
    setOpenDropdown(null);
  };

  const handleRegionSelect = (item) => {
    setSelectedRegion(item);
    setOpenDropdown(null);
  };

  return (
    <nav className="bg-white border-gray-200 dark:bg-gray-900 shadow-sm">
      <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
        {/* Logo */}
        <div className="flex justify-between items-center gap-4">
          <img
            src="https://flowbite.com/docs/images/logo.svg"
            className="h-8 w-auto sm:h-9"
            alt="Logo"
          />
          <span className="text-lg sm:text-xl md:text-2xl font-semibold whitespace-nowrap dark:text-white">
            Piphopkun TV
          </span>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="flex items-center gap-2 md:hidden">
          {/* Mobile Search Icon */}
          <button
            onClick={() => setShowMobileSearch(!showMobileSearch)}
            className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700"
          >
            <FaSearch />
          </button>

          {/* Dark/Light Toggle on Mobile */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-lg bg-gray-200 dark:bg-gray-600 text-gray-800 dark:text-gray-200"
          >
            {darkMode ? (
              <FaSun className="text-amber-400 text-lg" />
            ) : (
              <FaMoon className="text-amber-100 text-lg" />
            )}
          </button>

          {/* Menu Toggle */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="p-2 w-10 h-10 flex justify-center items-center text-sm text-gray-500 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
          >
            <svg
              className="w-5 h-5"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 17 14"
            >
              <path
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M1 1h15M1 7h15M1 13h15"
              />
            </svg>
          </button>
        </div>

        {/* Menu */}
        <div
          className={`${
            isMenuOpen ? "block" : "hidden"
          } w-full md:flex md:w-auto md:items-center md:space-x-6`}
        >
          <ul className="flex flex-col p-4 mt-4 border border-gray-100 rounded-lg bg-gray-50 md:flex-row md:mt-0 md:border-0 md:bg-transparent dark:bg-gray-800 md:dark:bg-gray-900 gap-4 md:gap-6">
            <li>
              <a
                href="#"
                className="py-2 px-3 text-gray-900 hover:text-blue-700 dark:text-white"
              >
                Home
              </a>
            </li>
            <li>
              <a
                href="#"
                className="py-2 px-3 text-gray-900 hover:text-blue-700 dark:text-white"
              >
                About
              </a>
            </li>

            {/* Series Dropdown */}
            <li className="relative">
              <button
                onClick={() => toggleDropdown("series")}
                className="flex items-center py-2 px-3 text-gray-900 hover:text-blue-700 md:p-0 dark:text-white md:dark:hover:text-blue-500"
              >
                {selectedSeries}
                <svg
                  className="w-3 h-3 ml-2"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 10 6"
                >
                  <path
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="m1 1 4 4 4-4"
                  />
                </svg>
              </button>
              {openDropdown === "series" && (
                <div className="absolute left-0 mt-2 w-44 bg-white rounded-lg shadow-lg dark:bg-gray-700 z-20">
                  <ul className="py-2 text-sm text-gray-700 dark:text-gray-200">
                    <li>
                      <a
                        href="#"
                        className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600"
                        onClick={() => handleSeriesSelect("Hollywood")}
                      >
                        Hollywood
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600"
                        onClick={() => handleSeriesSelect("Kdrama")}
                      >
                        Kdrama
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600"
                        onClick={() => handleSeriesSelect("Animation")}
                      >
                        Animation
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600"
                        onClick={() => handleSeriesSelect("Donghua")}
                      >
                        Donghua
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600"
                        onClick={() => handleSeriesSelect("Khmer Series")}
                      >
                        Khmer Series
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600"
                        onClick={() => handleSeriesSelect("Actions")}
                      >
                        Actions
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600"
                        onClick={() => handleSeriesSelect("Horror")}
                      >
                        Horror
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600"
                        onClick={() => handleSeriesSelect("Romantic")}
                      >
                        Romantic
                      </a>
                    </li>
                  </ul>
                </div>
              )}
            </li>

            {/* Region Dropdown */}
            <li className="relative">
              <button
                onClick={() => toggleDropdown("region")}
                className="flex items-center py-2 px-3 text-gray-900 hover:text-blue-700 md:p-0 dark:text-white md:dark:hover:text-blue-500"
              >
                {selectedRegion}
                <svg
                  className="w-3 h-3 ml-2"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 10 6"
                >
                  <path
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="m1 1 4 4 4-4"
                  />
                </svg>
              </button>
              {openDropdown === "region" && (
                <div className="absolute left-0 mt-2 w-44 bg-white rounded-lg shadow-lg dark:bg-gray-700 z-20">
                  <ul className="py-2 text-sm text-gray-700 dark:text-gray-200">
                    <li>
                      <a
                        href="#"
                        className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600"
                        onClick={() => handleRegionSelect("KH")}
                      >
                        Khmer
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600"
                        onClick={() => handleRegionSelect("CH")}
                      >
                        China
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600"
                        onClick={() => handleRegionSelect("US")}
                      >
                        The United State
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600"
                        onClick={() => handleRegionSelect("JP")}
                      >
                        Japan
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600"
                        onClick={() => handleRegionSelect("KR")}
                      >
                        Korea
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600"
                        onClick={() => handleRegionSelect("UK")}
                      >
                        The United Kingdom 
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600"
                        onClick={() => handleRegionSelect("INDO")}
                      >
                        Indonesia
                      </a>
                    </li>
                  </ul>
                </div>
              )}
            </li>

            <li>
              <a
                href="#"
                className="py-2 px-3 text-gray-900 hover:text-blue-700 dark:text-white"
              >
                Contact
              </a>
            </li>
          </ul>

          {/* Search box for md+ */}
          <form className="hidden md:flex md:ml-4">
            <input
              type="search"
              placeholder="Search..."
              className="p-2 w-64 text-sm text-gray-900 border border-gray-300 rounded-l-lg bg-gray-50 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
            />
            <button
              type="submit"
              className="px-4 py-2 text-white bg-blue-700 hover:bg-blue-800 rounded-r-lg dark:bg-blue-600 dark:hover:bg-blue-700"
            >
              Search
            </button>
          </form>

          {/* Dark/Light Mode Toggle for md+ */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="hidden md:ml-4 md:p-2 md:rounded-lg md:bg-gray-200 md:dark:bg-gray-600 md:text-gray-800 md:dark:text-gray-200 md:block"
          >
            {darkMode ? (
              <FaSun className="text-amber-400 text-xl" />
            ) : (
              <FaMoon className="text-amber-100 text-xl" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Search Box */}
      {showMobileSearch && (
        <div className="p-4 border-t border-gray-200 dark:border-gray-700 md:hidden">
          <form className="flex">
            <input
              type="search"
              placeholder="Search..."
              className="p-2 w-full text-sm text-gray-900 border border-gray-300 rounded-l-lg bg-gray-50 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
            />
            <button
              type="submit"
              className="px-4 py-2 text-white bg-blue-700 hover:bg-blue-800 rounded-r-lg dark:bg-blue-600 dark:hover:bg-blue-700"
            >
              Search
            </button>
          </form>
        </div>
      )}
    </nav>
  );
};

export default Navbar;