import React from "react";

const Events = () => {
  const events = [
    {
      title: "Formation Python 2024",
      date: "09-10 Octobre 2024",
      image: "event2.png",
      description:
        "Dans le cadre de ses activités de formation, le Club AI & Dev Community a eu le plaisir d’accueillir M. Taoufik Amzil pour animer une session dédiée à l’initiation au langage Python. À travers une approche simple et interactive, cette formation a permis aux participants de se familiariser avec les bases de la programmation et de renforcer leurs compétences pratiques.",
    },
    {
      title: "Atelier : Poster scientifique",
      date: "22 Juin 2025",
      image: "event1.jpg",
      description:
       "le Club AI & Dev Community et le Club Soft Skills ontorganisé le PFA Day autour du thème Révolutions par l’IA.L’événement a permis aux étudiants d’explorer les enjeux et applications de l’intelligence artificielle face aux défis du futur"
    },
    {
      title: "Conference : AI & Ses domaines d’application",
      date: "09 Novembre 2024",
      image: "event3.jpeg",
      description:
        "Le Club AI & Dev Community a tenu une conférence sur les applications concrètes de l’IA dans des domaines variés comme la santé, l’industrie ou l’éducation,offrant aux étudiants un aperçu clair de son impact réel"
    },
    {
      title: "Atelier: Machine Learning",
      date: " 21/22 novembre 2025/ td 16 - FSBM",
      image: "event5.jpg",
      description:
        "Nous avons organisé deux séances interactives de séances interactives de Machine Learning, axées sur la découverte des concepts de base et l’échange avec les participants.",
    } ,  
     {
      title: "Formation langue chinoise",
      date: " 20 Novembre 2024 ",
      image: "event4.png",
      description:
        "Le Club AI & Dev Community a proposé une formation en langue chinoise afin de permettre aux étudiants de découvrir les bases de cette langue stratégique. Cette initiative vise à encourager l’ouverture culturelle et à renforcer les compétences linguistiques des participants dans un contexte de collaboration internationale croissante ",
     },
    ]
  return (
    <section
      id="events"
      className="bg-slate-900 text-white py-20 px-8"
    >
      <h2 className="text-sky-400 text-4xl font-bold text-center mb-12">
        Nos Événements
      </h2>

      <div className="flex flex-wrap justify-center gap-8">
        {events.map((event, index) => (
          <div
            key={index}
            className="bg-slate-800 rounded-xl overflow-hidden w-80 hover:scale-105 transition duration-300 shadow-lg"
          >
            <img
              src={event.image}
              alt={event.title}
              className="w-full h-48 object-cover"
            />

            <div className="p-6">
              <span className="text-sky-400 text-sm font-bold">
                {event.date}
              </span>

              <h3 className="text-white text-xl font-bold mt-2 mb-3">
                {event.title}
              </h3>

              <p className="text-slate-400 text-sm">
                {event.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Events;