export default function Home() {
  const prenom = "Patrick"
  const metier = "Product Manager"
  const age = 40
  const ville = "Saint Maur des Fossés"
  
  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-50">
      <div className="text-center p-8">
        <h1 className="text-4xl font-bold text-slate-900 mb-4">
          Bonjour {prenom} 👋, tu as {age} ans car tu es né en {2026-age} !
        </h1>
        <p className="text-xl text-slate-600">
          {metier} en route vers les compétences IA et tech dans la ville de {ville}
        </p>
        <p className="mt-8 text-sm text-slate-400">
          Premier projet Next.js — {new Date().toLocaleDateString("fr-FR")}
        </p>
        <p> J'essaie d'écrire un nouveau paragraphe </p>
        <p>Test d'un autre paragraghe encore !!!</p>
      </div>
    </main>
  )
}