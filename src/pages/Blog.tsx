import { Link } from 'react-router-dom';
import { 
  Search, 
  Calendar, 
  User, 
  Clock, 
  ArrowRight,
  Tag
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { blogPosts } from '@/data/products';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const categories = [
  'Tous',
  'Conseils',
  'Promotions',
  'Nutrition',
  'Élevage',
  'Actualités'
];

export function Blog() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });

  return (
    <main className="pt-20 lg:pt-24 min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
            Actualités et conseils
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Découvrez nos conseils d'élevage, nos promotions et les actualités 
            du monde avicole en Côte d'Ivoire.
          </p>
        </div>

        {/* Search */}
        <div className="max-w-md mx-auto mb-8">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
            <Input
              type="text"
              placeholder="Rechercher un article..."
              className="pl-10"
            />
          </div>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                cat === 'Tous'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-slate-600 hover:bg-blue-50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Featured Post */}
        <div className="mb-12">
          <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
            <div className="grid lg:grid-cols-2">
              <div className="aspect-video lg:aspect-auto bg-slate-100 flex items-center justify-center">
                <Tag className="h-16 w-16 text-slate-300" />
              </div>
              <div className="p-8 lg:p-12 flex flex-col justify-center">
                <Badge className="w-fit mb-4 bg-blue-100 text-blue-700 hover:bg-blue-100">
                  {blogPosts[0].category}
                </Badge>
                <h2 className="text-2xl lg:text-3xl font-bold text-slate-900 mb-4">
                  {blogPosts[0].title}
                </h2>
                <p className="text-slate-600 mb-6">
                  {blogPosts[0].excerpt}
                </p>
                <div className="flex items-center gap-4 text-sm text-slate-500 mb-6">
                  <span className="flex items-center gap-1">
                    <User className="h-4 w-4" />
                    {blogPosts[0].author}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    {blogPosts[0].publishedAt.toLocaleDateString('fr-FR')}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    {blogPosts[0].readTime} min
                  </span>
                </div>
                <Link to={`/blog/${blogPosts[0].id}`}>
                  <Button className="w-fit bg-blue-600 hover:bg-blue-700">
                    Lire l'article
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Posts Grid */}
        <div ref={ref} className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.slice(1).map((post, index) => (
            <article
              key={post.id}
              className={`bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg 
                transition-all duration-300 hover:-translate-y-1 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ 
                transitionDelay: isVisible ? `${index * 100}ms` : '0ms'
              }}
            >
              <div className="aspect-video bg-slate-100 flex items-center justify-center">
                <Tag className="h-12 w-12 text-slate-300" />
              </div>
              <div className="p-6">
                <Badge className="mb-3 bg-blue-100 text-blue-700 hover:bg-blue-100">
                  {post.category}
                </Badge>
                <h3 className="text-xl font-semibold text-slate-900 mb-2 hover:text-blue-600 transition-colors">
                  <Link to={`/blog/${post.id}`}>
                    {post.title}
                  </Link>
                </h3>
                <p className="text-slate-600 text-sm mb-4 line-clamp-2">
                  {post.excerpt}
                </p>
                <div className="flex items-center gap-3 text-sm text-slate-500">
                  <span>{post.author}</span>
                  <span>•</span>
                  <span>{post.readTime} min de lecture</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Newsletter */}
        <div className="mt-16 bg-blue-600 rounded-2xl p-8 lg:p-12 text-center text-white">
          <h2 className="text-2xl font-bold mb-4">
            Restez informé
          </h2>
          <p className="text-blue-100 mb-6 max-w-md mx-auto">
            Abonnez-vous à notre newsletter pour recevoir nos derniers articles 
            et offres exclusives.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <Input
              type="email"
              placeholder="Votre email"
              className="bg-white/10 border-white/20 text-white placeholder:text-white/60"
            />
            <Button className="bg-white text-blue-600 hover:bg-blue-50">
              S'abonner
            </Button>
          </div>
        </div>
      </div>
    </main>
  );
}
