import { useState, useEffect } from 'react'

function App() {
  const [joueurs, setJoueurs] = useState([])
  const [equipes, setEquipes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  
  // État pour le formulaire d'ajout
  const [newJoueur, setNewJoueur] = useState({
    id: '',
    nom: '',
    age: '',
    poste: 'Attaquant',
    equipe: ''
  })
  const [submitting, setSubmitting] = useState(false)

  const API_URL = 'http://localhost:5000'

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      setLoading(true)
      const [resJoueurs, resEquipes] = await Promise.all([
        fetch(`${API_URL}/joueurs`),
        fetch(`${API_URL}/equipes`)
      ])

      if (!resJoueurs.ok || !resEquipes.ok) throw new Error('Erreur lors de la récupération des données')

      const dataJoueurs = await resJoueurs.json()
      const dataEquipes = await resEquipes.json()

      setJoueurs(dataJoueurs)
      setEquipes(dataEquipes)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleAddJoueur = async (e) => {
    e.preventDefault()
    try {
      setSubmitting(true)
      const res = await fetch(`${API_URL}/joueurs`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...newJoueur,
          id: Number(newJoueur.id),
          age: Number(newJoueur.age)
        })
      })

      if (!res.ok) {
        const errData = await res.json()
        throw new Error(errData.message || 'Erreur lors de l\'ajout')
      }

      // Réinitialiser le formulaire et rafraîchir la liste
      setNewJoueur({ id: '', nom: '', age: '', poste: 'Attaquant', equipe: '' })
      await fetchData()
      alert('Joueur ajouté avec succès !')
    } catch (err) {
      alert(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans text-slate-900">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <header className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-6">
          <div>
            <h1 className="text-4xl font-black text-slate-900 tracking-tight">DASHBOARD <span className="text-blue-600">SPORTIF</span></h1>
            <p className="text-slate-500 font-medium">Gestion centralisée des effectifs et des clubs</p>
          </div>
          <div className="flex gap-2">
            <div className="bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-lg text-center">
              <span className="block text-xs text-slate-400 uppercase font-bold tracking-wider">Total Joueurs</span>
              <span className="text-xl font-black text-blue-600">{joueurs.length}</span>
            </div>
            <div className="bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-lg text-center">
              <span className="block text-xs text-slate-400 uppercase font-bold tracking-wider">Équipes</span>
              <span className="text-xl font-black text-indigo-600">{equipes.length}</span>
            </div>
          </div>
        </header>

        {loading && !joueurs.length ? (
          <div className="flex flex-col justify-center items-center h-96">
            <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-600 mb-4"></div>
            <p className="text-slate-500 font-bold animate-pulse">Chargement des données...</p>
          </div>
        ) : error ? (
          <div className="bg-red-50 border-2 border-red-200 text-red-700 p-6 rounded-2xl mb-8 flex items-center justify-between">
            <div>
              <p className="font-black text-lg">Oups ! Une erreur est survenue</p>
              <p className="opacity-80">{error}</p>
            </div>
            <button onClick={fetchData} className="bg-red-600 text-white px-6 py-2 rounded-xl font-bold hover:bg-red-700 transition-all shadow-lg shadow-red-200">
              Réessayer
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
            
            {/* Colonne de Gauche : Formulaire et Équipes */}
            <div className="xl:col-span-1 space-y-8">
              
              {/* Formulaire d'Ajout */}
              <section className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden">
                <div className="bg-slate-900 p-6 text-white">
                  <h2 className="text-xl font-black flex items-center gap-2">
                    <span className="bg-blue-600 p-1.5 rounded-lg text-white">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
                      </svg>
                    </span>
                    NOUVEAU JOUEUR
                  </h2>
                </div>
                <form onSubmit={handleAddJoueur} className="p-6 space-y-4">
                  <div>
                    <label className="block text-xs font-black text-slate-400 uppercase mb-1 tracking-widest">Identifiant (ID)</label>
                    <input 
                      type="number" required 
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all font-bold"
                      value={newJoueur.id}
                      onChange={(e) => setNewJoueur({...newJoueur, id: e.target.value})}
                      placeholder="Ex: 10"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-black text-slate-400 uppercase mb-1 tracking-widest">Nom Complet</label>
                    <input 
                      type="text" required 
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all font-bold"
                      value={newJoueur.nom}
                      onChange={(e) => setNewJoueur({...newJoueur, nom: e.target.value})}
                      placeholder="Ex: Kylian Mbappé"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-black text-slate-400 uppercase mb-1 tracking-widest">Âge</label>
                      <input 
                        type="number" required 
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all font-bold"
                        value={newJoueur.age}
                        onChange={(e) => setNewJoueur({...newJoueur, age: e.target.value})}
                        placeholder="25"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-black text-slate-400 uppercase mb-1 tracking-widest">Poste</label>
                      <select 
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all font-bold appearance-none"
                        value={newJoueur.poste}
                        onChange={(e) => setNewJoueur({...newJoueur, poste: e.target.value})}
                      >
                        <option>Attaquant</option>
                        <option>Milieu</option>
                        <option>Défenseur</option>
                        <option>Gardien</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-black text-slate-400 uppercase mb-1 tracking-widest">Équipe</label>
                    <select 
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all font-bold appearance-none"
                      value={newJoueur.equipe}
                      onChange={(e) => setNewJoueur({...newJoueur, equipe: e.target.value})}
                    >
                      <option value="">Sélectionner une équipe</option>
                      {equipes.map(e => (
                        <option key={e._id} value={e._id}>{e.nom}</option>
                      ))}
                    </select>
                  </div>
                  <button 
                    disabled={submitting}
                    className="w-full bg-blue-600 text-white font-black py-4 rounded-2xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 disabled:opacity-50 disabled:cursor-not-allowed mt-2"
                  >
                    {submitting ? 'ENVOI EN COURS...' : 'VALIDER L\'INSCRIPTION'}
                  </button>
                </form>
              </section>

              {/* Liste des Équipes */}
              <section className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 p-6">
                <h2 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-6">Clubs Partenaires</h2>
                <div className="space-y-4">
                  {equipes.map(e => (
                    <div key={e._id} className="flex items-center gap-4 p-3 rounded-2xl hover:bg-slate-50 transition-all group border border-transparent hover:border-slate-100">
                      <div className="h-12 w-12 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-black text-lg shadow-lg shadow-indigo-100 group-hover:scale-110 transition-transform">
                        {e.nom.charAt(0)}
                      </div>
                      <div>
                        <h3 className="font-black text-slate-800 leading-none mb-1">{e.nom}</h3>
                        <p className="text-xs text-slate-500 font-bold uppercase tracking-tighter">{e.ville}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            {/* Colonne de Droite : Liste des Joueurs */}
            <div className="xl:col-span-3">
              <div className="bg-white rounded-[2rem] shadow-2xl shadow-slate-200/40 border border-slate-100 overflow-hidden">
                <div className="p-8 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <h2 className="text-2xl font-black text-slate-900 flex items-center gap-3">
                    EFFECTIF ACTUEL
                    <span className="bg-slate-100 text-slate-500 text-sm px-3 py-1 rounded-full font-bold">
                      {joueurs.length}
                    </span>
                  </h2>
                  <div className="relative">
                    <input 
                      type="text" 
                      placeholder="Rechercher un joueur..." 
                      className="bg-slate-50 border border-slate-200 rounded-full px-6 py-2.5 text-sm font-medium outline-none focus:ring-2 focus:ring-blue-500 w-full sm:w-64"
                    />
                  </div>
                </div>
                
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="bg-slate-50/50 text-slate-400 text-[10px] font-black uppercase tracking-[0.2em]">
                        <th className="px-8 py-4">ID</th>
                        <th className="px-8 py-4">Informations Joueur</th>
                        <th className="px-8 py-4">Rôle Terrain</th>
                        <th className="px-8 py-4">Club Actuel</th>
                        <th className="px-8 py-4">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {joueurs.map((j) => (
                        <tr key={j._id} className="hover:bg-blue-50/30 transition-colors group">
                          <td className="px-8 py-6">
                            <span className="font-black text-slate-300 group-hover:text-blue-600 transition-colors">#{j.id}</span>
                          </td>
                          <td className="px-8 py-6">
                            <div className="flex items-center gap-4">
                              <div className="h-10 w-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-400 group-hover:bg-blue-600 group-hover:text-white transition-all font-black">
                                {j.nom.charAt(0)}
                              </div>
                              <div>
                                <div className="font-black text-slate-800 text-base">{j.nom}</div>
                                <div className="text-xs text-slate-400 font-bold uppercase tracking-wider">{j.age} ANS</div>
                              </div>
                            </div>
                          </td>
                          <td className="px-8 py-6">
                            <span className={`
                              px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-sm
                              ${j.poste === 'Attaquant' ? 'bg-orange-100 text-orange-600 shadow-orange-100' : 
                                j.poste === 'Milieu' ? 'bg-blue-100 text-blue-600 shadow-blue-100' : 
                                j.poste === 'Défenseur' ? 'bg-green-100 text-green-600 shadow-green-100' : 
                                'bg-slate-100 text-slate-600 shadow-slate-100'}
                            `}>
                              {j.poste}
                            </span>
                          </td>
                          <td className="px-8 py-6">
                            {j.equipe ? (
                              <div className="flex items-center gap-2">
                                <span className="h-2 w-2 bg-indigo-500 rounded-full"></span>
                                <span className="font-black text-slate-700">{j.equipe.nom}</span>
                              </div>
                            ) : (
                              <span className="text-slate-300 font-bold italic text-sm tracking-tight">AGENT LIBRE</span>
                            )}
                          </td>
                          <td className="px-8 py-6">
                            <button className="text-slate-300 hover:text-red-500 transition-colors">
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                              </svg>
                            </button>
                          </td>
                        </tr>
                      ))}
                      {joueurs.length === 0 && (
                        <tr>
                          <td colSpan="5" className="px-8 py-20 text-center">
                            <div className="flex flex-col items-center opacity-20">
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-20 w-20 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                              </svg>
                              <p className="font-black text-2xl uppercase tracking-[0.3em]">Aucun effectif</p>
                            </div>
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

          </div>
        )}
      </div>
    </div>
  )
}

export default App
