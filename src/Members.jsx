import React from "react";

const Members = () => {
  const members = [
    {
      name: "Fatima Zahrae Er-raqi",
      role: "Présidente",
      photo: "logo4.jpg",
    },
    {
      name: "Younes el kadmiri",
      role: "Vice-Président",
      photo: "Logo5.jpg",
    },
    {
      name: "Wiam boulif",
      role: "Secrétaire général",
      photo: "Logo7.jpg",
    },
    {
      name: "Sara Rizk",
      role: "Responsable des événements",
      photo: "Logo6.jpg",
    },
    {
      name: "Ayman Chebaki",
      role: "Responsable cellule AI & Dev",
      photo: "Logo9.jpg",
    },
    {
      name: "Meryem mouktder",
      role: "Trésorière",
      photo: "Logo8.jpg",
    },
  ];

  return (
    <section
      id="members"
      className="bg-slate-800 text-white py-20 px-8"
    >
      <h2 className="text-white text-4xl font-bold text-center mb-12">
        Nos Membres
      </h2>

      <div className="flex flex-wrap justify-center gap-8">
        {members.map((member, index) => (
          <div
            key={index}
            className="bg-slate-900 rounded-xl p-6 text-center w-56 hover:scale-105 transition duration-300"
          >
            <img
              src={member.photo}
              alt={member.name}
              className="h-24 w-24 rounded-full mx-auto mb-4 object-cover border-4 border-sky-400"
            />

            <h3 className="text-white font-bold text-lg">
              {member.name}
            </h3>

            <p className="text-sky-400 text-sm mt-2">
              {member.role}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Members;