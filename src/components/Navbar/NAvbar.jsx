import React, { useState } from "react";
import NavMenu from "./NavMenu";
// import CurrencySelector from "./CurrencySelector";
import SearchBar from "./SearchBar";
import AccountIcons from "./Accounticon";

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="w-full bg-white shadow sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-20">
        {/* Left: Logo */}
        <div className="flex-shrink-0">
          <span className="font-bold text-secondary text-4xl">नी</span>
          <h1 className="font-PlusJakarta">hello</h1>
        </div>

        {/* Desktop Menu */}
        <NavMenu className="hidden md:flex ml-8" />

        {/* Right Section: Currency, Search, Account */}
        <div className="flex items-center space-x-4">
          {/* <CurrencySelector /> */}
          <SearchBar />
          <AccountIcons />
          {/* Mobile Menu Button */}
          <button
            className="md:hidden flex items-center"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <svg
              className="w-6 h-6"
              fill="none" stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
      {/* Mobile Menu */}
      <NavMenu isMobile open={mobileMenuOpen} />
    </nav>
  );
};

export default Navbar;
