import { useState } from 'react'
import Accueil from './page/Accueil';
import Catalogue from './page/Catalogue';
import Contact from './page/Contact';
import Detail from './page/Detail';
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import Formulaire from './page/Formulaire';

export default function App() {
  const [produits, setProduits] = useState ([
    {id:1, titre: "Ordinateur Portable Pro 14", categorie: "INFORMATIQUE", prix: 450000, description: "Processeur rapide, 16 Go de RAM et SSD 512 Go, idéal pour le développement."},
    {id:2, titre: "Ecran IPS 27 pouces", categorie: "PERIPHERIQUES", prix: 135000, description: "Écran PC 27 pouces à dalle IPS offrant des couleurs fidèles et de larges angles de vision."
},
    {id:3, titre: "Clavier Mécanique Sans Fil", categorie: "ACCESSOIRES", prix: 45000, description: "Clavier mécanique sans fil offrant une frappe précise, réactive et une connexion Bluetooth stable."}
  ]);

  const ajouterProduit = (nouveau) => {
    setProduits([...produits, nouveau]);
  };

console.log(ajouterProduit);
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-50 text-slate-800">
        <nav className="bg-slate-900 text-white shadow-md">
          <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
            <div className='text-green-400 font-bold'>MonApp</div>
            <div className="flex gap-6">
                <Link to="/">Accueil</Link>
                <Link to="/catalogue">Catalogue</Link>
                <Link to="/contact">Contact</Link>
            </div>
          </div>
        </nav>
        <main className='max-w-4xl px-5 py-10 mx-auto'>
            <Routes>
                <Route path='/' element={<Accueil/>} />
                <Route path='/catalogue' element={<Catalogue produits={produits} />} />
                <Route path='/contact' element={<Contact/>} />
                <Route path='/catalogue/:id' element={<Detail produits={produits} />} />
                {/* <Route path='/catalogue/nouveau' element={<Formulaire/>} /> */}
                <Route path='/catalogue/nouveau' element={<Formulaire ajouterProduit={ajouterProduit} />} />
            </Routes>

        </main>

      </div>
    </BrowserRouter>

  );
}
