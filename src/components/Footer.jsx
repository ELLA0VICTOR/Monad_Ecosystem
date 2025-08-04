import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-purple-900 text-white text-sm py-6 px-4 mt-20">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
        <p>© {new Date().getFullYear()} Monad Labs. All rights reserved.</p>
        <p>
          Built with <span className="text-purple-300 font-semibold">React</span> &{' '}
          <span className="text-purple-300 font-semibold">Tailwind CSS</span>.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
