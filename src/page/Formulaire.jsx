import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Formulaire({ ajouterProduit }) {
    const [nom, setNom] = useState("");
    const [prix, setPrix] = useState("");
    const [categorie, setCategorie] = useState("INFORMATIQUE");
    const [description, setDescription] = useState("");
    const [erreur, setErreur] = useState("");

    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        if(nom.trim() === "") {
            setErreur("Le nom est obligatoire.");
            return;
        }
        
        const nouveau = {
            id: Date.now(),
            titre: nom.trim(),
            categorie: categorie,
            prix: Number(prix),
            description: description,
        };
        ajouterProduit(nouveau);
        navigate("/catalogue");
    }

    return (
        <div className="max-w-xl mx-auto bg-white p-8 rounded-xl shadow-sm border border-slate-200">
            <h1 className="text-2xl font-bold text-slate-900 mb-6">Ajouter un nouvel article</h1>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <label className="text-sm font-semibold text-slate-700" htmlFor="nom">Nom de l'article</label>
                <input className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-500" type="text" placeholder="Ex. Souris" id="nom" required value={nom} onChange={(e) => {
                    setNom(e.target.value)
                    setErreur("")
                    }} />
                {erreur && <p className="text-red-600 text-sm">{erreur}</p>}
                    
                <label className="text-sm font-semibold text-slate-700" htmlFor="cat">Catégorie</label>
                <select className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-500" id="cat" value={categorie} onChange={(e) => setCategorie(e.target.value)}>
                    <option value="INFORMATIQUE">INFORMATIQUE</option>
                    <option value="PERIPHERIQUES">PERIPHERIQUES</option>
                    <option value="ACCESSOIRES">ACCESSOIRES</option>
                </select>
                
                <label className="text-sm font-semibold text-slate-700" htmlFor="prix">Prix (en FCFA)</label>
                <input className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-500" id="prix" type="number" min="0" placeholder="Ex: 1500" required value={prix} onChange={(e) => setPrix(e.target.value)} />
                
                <label className="text-sm font-semibold text-slate-700" htmlFor="desc">Description</label>
                <textarea className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-500" id="desc" placeholder="Caractéristiques principales..." value={description} onChange={(e) => setDescription(e.target.value)} />
                <div className="flex justify-end gap-4 items-center">
                    <Link to="/catalogue" className="text-slate-600 font-semibold hover:text-slate-900">Annuler</Link>
                    <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 cursor-pointer" type="submit">Enregistrer l'article</button>
                </div>
                
            </form>
        </div>
    );
}