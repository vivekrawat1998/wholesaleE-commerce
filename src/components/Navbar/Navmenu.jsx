import React from "react";

// Menu list for scalability: modify/add easily!
const menuItems = [
  { name: "All Products", href: "/products" },
  { name: "Most Wanted", href: "/most-wanted" },
  { name: "New Arrivals", href: "/new-arrivals" },
  { name: "Categories", href: "/categories" },
  { name: "Kurtis", href: "/kurtis" },
  { name: "Collections", href: "/collections" },
  { name: "Nishomen", href: "/nishomen" },
  { name: "Contact", href: "/contact" },
];

const NavMenu = ({ className, isMobile, open }) => {
  if (isMobile) {
    return (
      open && (
        <div className="md:hidden  bg-white shadow">
          <ul className="flex flex-col">
            {menuItems.map(item => (
              <ul className="font-PlusJakarta" key={item.name}>
                <li
                  className="block px-4 py-3 font-PlusJakarta text-gray-700 hover:bg-gray-100"
                >
                  {item.name}
                </li>
              </ul>
            ))}


          </ul>
        </div>
      )
    );
  }
  return (
    <ul className={`flex space-x-6 ${className}`}>
      {menuItems.map(item => (
        <li key={item.name}>
          <a
            href={item.href}
            className="text-gray-700 hover:text-black transition"
          >
            {item.name}
          </a>
        </li>
      ))}
    </ul>
  );
};

export default NavMenu;
