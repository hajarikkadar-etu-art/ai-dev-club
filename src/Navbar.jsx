import { useState } from "react";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-white px-8 py-4 flex justify-between items-center sticky top-0 z-50">
      {/*top-0 تلصق f أعلى الصفحةz-50تبقى فوق كل العناصر */}
      
      {/* Logo + Nom */}
      <div className="flex items-center gap-3">   {/*flex كيحط العناصر جنب بعض (أفقي 
        items-center كيحط العناصر f الوسط عمودياً  */ }
        <img src="logo.jpeg" alt="logo" className="h-10 w-10 rounded-full" />
        <span className="text-sky-400 text-2xl font-bold">AI  Dev Community</span>
      </div>
       
      {/* Liens */}
      <ul className="flex gap-8 list-none">
        <li><a href="#hero" className="text-black hover:text-sky-400 ">Accueil</a></li>
        <li><a href="#members" className="text-black hover:text-sky-400">Membres</a></li>
        <li><a href="#events" className="text-black hover:text-sky-400">Événements</a></li>
        <li><a href="#contact" className="text-black hover:text-sky-400">Contact</a></li>
      </ul>

    </nav>
  );
};

export default Navbar;