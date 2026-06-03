import { useState } from "react";

const JoinButton = () => {
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="bg-slate-900 text-white text-center py-16 px-8">
      <h2 className="text-sky-400 text-3xl font-bold mb-4">
        Rejoignez-nous !
      </h2>

      <p className="text-slate-400 text-lg mb-8">
        Faites partie de notre communauté et développez vos compétences !
      </p>

      {!showForm ? (
        <button
          onClick={() => setShowForm(true)}
          className="bg-sky-400 text-slate-900 px-10 py-4 rounded-lg font-bold text-xl hover:bg-sky-300 transition cursor-pointer"
        >
          Rejoindre le club
        </button>
      ) : (
        <form className="max-w-lg mx-auto bg-slate-800 p-8 rounded-xl text-left">
          <div className="mb-4">
            <label className="block mb-2">Nom</label>
            <input
              type="text"
              className="w-full p-3 rounded bg-slate-700 text-white"
            />
          </div>

          <div className="mb-4">
            <label className="block mb-2">Prénom</label>
            <input
              type="text"
              className="w-full p-3 rounded bg-slate-700 text-white"
            />
          </div>

          <div className="mb-4">
            <label className="block mb-2">Email</label>
            <input
              type="email"
              className="w-full p-3 rounded bg-slate-700 text-white"
            />
          </div>

          <div className="mb-4">
            <label className="block mb-2">Établissement</label>
            <input
              type="text"
              className="w-full p-3 rounded bg-slate-700 text-white"
            />
          </div>

          <div className="mb-4">
            <label className="block mb-2">Téléphone</label>
            <input
              type="tel"
              className="w-full p-3 rounded bg-slate-700 text-white"
            />
          </div>

          <div className="mb-4">
            <label className="block mb-2">Filière</label>
            <input
              type="text"
              className="w-full p-3 rounded bg-slate-700 text-white"
            />
          </div>

          <div className="mb-6">
            <label className="block mb-2">CNI</label>
            <input
              type="text"
              className="w-full p-3 rounded bg-slate-700 text-white"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-sky-400 text-slate-900 py-3 rounded-lg font-bold hover:bg-sky-300"
          >
            Envoyer la demande
          </button>
        </form>
      )}
    </div>
  );
};

export default JoinButton;