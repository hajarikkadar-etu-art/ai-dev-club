import React from "react";
const Acceuil = () => {
  return (
    <section id="hero" className="bg-slate-900 text-white text-center py-20 px-8" style={{
    backgroundImage: "url('logo2.jpeg')",
    backgroundSize: "100%",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    minHeight: "100vh",}}>

      <img src="logo.jpeg" alt="logo" className="h-32 w-32 rounded-full mx-auto mb-6" />

      <h1 className="text-sky-400 text-5xl font-bold mb-4">
        AI & Dev Club
      </h1>

      <p className="  text-gray-200 text-lg max-w-xl mx-auto mb-8">
        AI & Dev Community est un club universitaire dédié à la promotion de l’intelligence artificielle, du développement informatique et des nouvelles technologies. Il organise des formations, ateliers, conférences et événements permettant aux étudiants de développer leurs compétences techniques, de travailler sur des projets innovants et de partager leurs connaissances dans un esprit de collaboration et d’apprentissage continu.
      </p>

      <button className="bg-sky-400 text-slate-900 px-8 py-3 rounded-lg font-bold text-lg hover:bg-sky-300 cursor-pointer">
        Rejoindre le club
      </button>

    </section>
  );
};

export default Acceuil;