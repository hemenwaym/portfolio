import React from 'react';

function Navbar() {
  const scrollTo = (id) => {
    document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className="fixed top-0 w-full bg-white shadow-md z-50">
      <div className="max-w-5xl mx-auto px-4 py-4 flex justify-center items-center">
        <ul className="flex gap-16">
          <li>
            <button onClick={() => scrollTo('home')} className="text-gray-700 hover:text-blue-500 font-medium text-lg">
              Home
            </button>
          </li>
          <li>
            <button onClick={() => scrollTo('about')} className="text-gray-700 hover:text-blue-500 font-medium text-lg">
              About
            </button>
          </li>
          <li>
            <button onClick={() => scrollTo('projects')} className="text-gray-700 hover:text-blue-500 font-medium text-lg">
              Projects
            </button>
          </li>
          <li>
            <button onClick={() => scrollTo('contact')} className="text-gray-700 hover:text-blue-500 font-medium text-lg">
              Contact
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;