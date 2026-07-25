import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, Home } from 'lucide-react';

const NotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] text-center px-6">
      <div className="p-4 bg-indigo-600/10 border border-indigo-500/20 rounded-full mb-6 text-indigo-400">
        <Compass className="w-16 h-16 animate-pulse" />
      </div>
      <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-3">404</h1>
      <h2 className="text-xl md:text-2xl font-semibold text-slate-300 mb-4">Page Not Found</h2>
      <p className="text-slate-400 max-w-md mb-8">
        The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
      </p>
      <Link
        to="/"
        className="flex items-center gap-2 px-5 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-medium rounded-xl transition-all hover:shadow-lg hover:shadow-indigo-600/30"
      >
        <Home className="w-5 h-5" />
        Return Home
      </Link>
    </div>
  );
};

export default NotFound;
