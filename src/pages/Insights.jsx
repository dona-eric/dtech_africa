// pages/Insights.jsx

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";
// import { api } from "../api/api"; // Laissez-le désactivé pour l'instant

const mockPosts = [
  {
    id: 1,
    title: "Comment l'IA peut transformer les PME en Afrique",
    excerpt: "Découvrez les bases de l’intelligence artificielle et ses applications concrètes pour stimuler la croissance des petites et moyennes entreprises sur le continent.",
    image: "https://source.unsplash.com/600x400/?africa,ai,business",
    created_at: "2025-09-01",
  },
  {
    id: 2,
    title: "Le rôle de la Data Science dans le développement urbain",
    excerpt: "Un guide pratique sur la manière dont la science des données peut être utilisée pour optimiser les services publics et la planification des villes intelligentes en Afrique.",
    image: "https://source.unsplash.com/600x400/?data,city,smart",
    created_at: "2025-08-20",
  },
  {
    id: 3,
    title: "Les 5 compétences essentielles pour le développeur africain de 2026",
    excerpt: "Un aperçu des compétences techniques et interpersonnelles clés à maîtriser pour exceller dans l'industrie technologique en pleine expansion.",
    image: "https://source.unsplash.com/600x400/?developer,future",
    created_at: "2025-08-10",
  },
];

export default function Insights() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPosts = async () => {
      // Simulation d'attente API
      await new Promise(resolve => setTimeout(resolve, 1000));
      // ➡️ Quand l'API sera prête, tu pourras réactiver :
      /*
      try {
        const data = await api.getArticles();
        setPosts(data);
      } catch (err) {
        setError("Impossible de charger les articles.");
      } finally {
        setLoading(false);
      }
      */
      setPosts(mockPosts);
      setLoading(false);
    };
    fetchPosts();
  }, []);

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6 }
    },
  };

  const NewsletterSection = () => (
    <div className="bg-white dark:bg-slate-800 border dark:border-slate-700 rounded-2xl shadow-xl p-8 lg:p-12 text-center mt-20">
      <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
        Restez à jour
      </h3>
      <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-lg mx-auto">
        Recevez nos dernières analyses, actualités et invitations aux événements.
      </p>
      <form className="flex flex-col sm:flex-row items-center justify-center gap-4">
        <div className="relative w-full sm:w-auto flex-1">
          <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="email"
            placeholder="Votre adresse email"
            className="w-full pl-12 pr-4 py-3 rounded-full bg-gray-100 dark:bg-slate-900 border border-gray-300 dark:border-slate-700 focus:ring-2 focus:ring-indigo-500 outline-none transition-colors"
          />
        </div>
        <button
          type="submit"
          className="w-full sm:w-auto px-8 py-3 rounded-full bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition-colors"
        >
          S'abonner
        </button>
      </form>
    </div>
  );

  if (loading) return <div className="text-center py-20 text-lg">Chargement...</div>;
  if (error) return <div className="text-red-500 text-center py-20 text-lg">{error}</div>;

  return (
    <div className="bg-gray-50 dark:bg-slate-900 text-gray-900 dark:text-white py-16 lg:py-24">
      <div className="container mx-auto px-6">
        {/* Header */}
        <header className="mb-16 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Insights & Ressources
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Découvrez nos analyses, études de cas et conseils d'experts pour rester à l'avant-garde de la technologie.
          </p>
        </header>

        {/* Grille des articles */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => (
            <motion.article
              key={post.id}
              className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-all duration-300 p-6 flex flex-col"
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {post.image && (
                <img
                  src={post.image}
                  alt={post.title}
                  className="rounded-xl mb-6 w-full h-48 object-cover"
                />
              )}
              <div className="flex-1">
                <h3 className="font-bold text-xl text-gray-900 dark:text-white mb-2 leading-tight">
                  {post.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-3">
                  {post.excerpt}
                </p>
              </div>
              <div className="mt-auto flex justify-between items-center pt-4 border-t border-gray-100 dark:border-slate-700">
                <span className="text-xs text-gray-500 dark:text-gray-500">
                  {new Date(post.created_at).toLocaleDateString("fr-FR", { year: 'numeric', month: 'long', day: 'numeric' })}
                </span>
                <a
                  href={`/insights/${post.id}`}
                  className="inline-flex items-center gap-2 text-sm text-indigo-600 hover:text-indigo-800 dark:text-indigo-400 dark:hover:text-indigo-300 transition-colors"
                >
                  Lire la suite <ArrowRight size={16} />
                </a>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Section de la Newsletter */}
        <NewsletterSection />
      </div>
    </div>
  );
}