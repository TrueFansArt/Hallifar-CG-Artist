import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="border-t border-zinc-800 py-12 text-center text-zinc-600 text-xs uppercase tracking-widest bg-[#0f1012]">
      <p>&copy; {new Date().getFullYear()} Alex Rivera CG. All Rights Reserved.</p>
      <div className="flex justify-center gap-6 mt-4">
          <a href="#" className="hover:text-zinc-400 transition-colors">Privacy</a>
          <a href="#" className="hover:text-zinc-400 transition-colors">Terms</a>
          <a href="#" className="hover:text-zinc-400 transition-colors">Sitemap</a>
      </div>
    </footer>
  );
};

export default Footer;