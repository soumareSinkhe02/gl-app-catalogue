import { useParams, Link } from "react-router-dom";

export default function Detail({ produits }) {
    const { id } = useParams();
    const produit = produits.find((p) => p.id === Number(id));
    return (
        <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200 max-w-xl mx-auto">
            <span className="bg-green-50 text-green-600 font-bold text-xs px-3 py-1 rounded-md inline-block">{produit.categorie}</span>
            <h1 className="text-3xl font-bold text-slate-900 mt-3">{produit.titre}</h1>
            <p className="text-2xl font-semibold text-green-600 mb-4">{produit.prix.toLocaleString("fr-FR")} FCFA</p>
            <p className="text-slate-600 border-t border-slate-200 pt-4 mb-6">{produit.description}</p>
            <Link to="/catalogue" className="font-semibold text-slate-900 hover:text-green-600">← Retour au catalogue</Link>
        </div>
    );
}