import { Link } from "react-router-dom";

export default function Catalogue({ produits}) {
  return (
    <div>
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-slate-900 mb-6">
         Notre Catalogue
        </h1>
        <Link to="/catalogue/nouveau" className="bg-green-600 text-white px-4 py-2 rounded-lg">+ Nouvel article</Link>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {produits.map((p) => (
            <div key={p.id} className="bg-white p-4 rounded-lg shadow-sm border border-slate-200">
                <span className="bg-green-50 text-green-600 font-bold text-xs px-3 py-1 rounded-md inline-block">{p.categorie}</span>
                <h2 className="text-3xl font-bold py-2">{p.titre}</h2>
                <p className="py-3">{p.prix.toLocaleString("fr-FR")} FCFA</p>
                {/* <button className="bg-slate-900 text-white w-full rounded-lg py-2 cursor-pointer hover:bg-green-600">Voir les détails</button> */}
                <Link to={`/catalogue/${p.id}`} className="bg-slate-900 text-white w-full rounded-lg py-2 cursor-pointer hover:bg-green-600 block text-center">Voir les détails</Link>
            </div>
        ))}
      </div>
    </div>
  );
}