const Footer = () => {
  return (
    <footer id="contact" className="bg-slate-950 text-white py-12 px-8">

      <div className="flex flex-wrap justify-center gap-16 mb-10">

        {/* Info club */}
        <div className="text-center">
          <h3 className="text-sky-400 text-xl font-bold mb-4">AI & Dev Club</h3>
          <p className="text-slate-400 text-sm">
            Club universitaire — FSBM<br/>
            Université Hassan II — Casablanca
          </p>
        </div>

        {/* Contact */}
        <div className="text-center">
          <h3 className="text-sky-400 text-xl font-bold mb-4">Contact</h3>
          <p className="text-slate-400 text-sm">aidevcommunity.vercel.app</p>
          <p className="text-slate-400 text-sm mt-2">+212 687830201</p>
        </div>

        {/* Réseaux sociaux */}
        <div className="text-center">
          <h3 className="text-sky-400 text-xl font-bold mb-4">Réseaux sociaux</h3>
          <p className="text-slate-400 text-sm">Instagram: aidev_communityfsbm</p>
          <p className="text-slate-400 text-sm mt-2">Facebook: Ai&dev community</p>
        </div>

      </div>

      {/* Copyright */}
      <p className="text-center text-slate-500 text-sm border-t border-slate-800 pt-6">
        © 2025 AI & Dev Club — FSBM. Tous droits réservés.
      </p>

    </footer>
  );
};

export default Footer;