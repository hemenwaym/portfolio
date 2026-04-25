import React from 'react';

function Footer() {
  return (
    <footer className="bg-gray-800 text-white text-center py-6">
      <p>© 2026 Matthew Hemenway</p>
      <div className="flex justify-center gap-6 mt-2">
        <a href="https://github.com/hemenwaym" target="_blank" rel="noreferrer" className="hover:text-blue-400">
          GitHub
        </a>
        <a href="mailto:ma615225@ucf.edu" className="hover:text-blue-400">
          Email
        </a>
      </div>
    </footer>
  );
}

export default Footer;