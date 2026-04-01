import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { 
  Calendar, 
  Clock, 
  Euro, 
  Users, 
  GraduationCap, 
  Award, 
  BookOpen, 
  Video, 
  MapPin, 
  Star,
  ChevronRight,
  CheckCircle2,
  Globe,
  Trophy
} from "lucide-react";

const categories = [
  { id: "VTC", label: "Formation VTC", icon: GraduationCap },
  { id: "Internationale", label: "Internationale", icon: Globe },
  { id: "E-learning", label: "E-learning", icon: Video },
];

const formations = [
  {
    id: 1,
    category: "VTC",
    title: "Préparation Complète Examen VTC",
    description: "Formation intensive pour réussir l'examen VTC du premier coup. Programme complet couvrant la théorie et la pratique.",
    duration: "35 heures",
    price: 1290,
    level: "Débutant à Confirmé",
    rating: 4.9,
    students: 342,
    image: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=800&h=500&fit=crop",
    badges: ["Certifié Qualiopi", "Agrément Préfectoral"],
    sessions: [
      { date: "14-28 Avril 2026", places: 8, total: 12, city: "Paris", time: "9h-17h" },
      { date: "05-19 Mai 2026", places: 4, total: 12, city: "Lyon", time: "9h-17h" },
      { date: "02-16 Juin 2026", places: 12, total: 12, city: "Marseille", time: "9h-17h" },
    ],
    features: ["Théorie approfondie", "Mise en situation pratique", "Mock exam", "Support inclus"]
  },
  {
    id: 2,
    category: "VTC",
    title: "Formation Continue Obligatoire",
    description: "Mise à jour des connaissances obligatoire pour les chauffeurs VTC en activité.",
    duration: "14 heures",
    price: 590,
    level: "Confirmé",
    rating: 4.8,
    students: 156,
    image: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=800&h=500&fit=crop",
    badges: ["Qualiopi", "Renouvellement carte pro"],
    sessions: [
      { date: "21-22 Avril 2026", places: 6, total: 10, city: "Paris", time: "9h-18h" },
      { date: "12-13 Mai 2026", places: 2, total: 10, city: "Paris", time: "9h-18h" },
    ],
    features: ["Nouveautés réglementaires", "Sécurité routière", "Relation client"]
  },
  {
    id: 3,
    category: "Internationale",
    title: "Formation VTC Internationale - Afrique",
    description: "Spécialisation pour l'exercice du métier de chauffeur VTC en Afrique francophone.",
    duration: "40 heures",
    price: 1490,
    level: "Tous niveaux",
    rating: 4.7,
    students: 89,
    image: "https://images.unsplash.com/photo-1523800503107-5bc3ba2a6f81?w=800&h=500&fit=crop",
    badges: ["Certification Internationale", "Partenaires locaux"],
    sessions: [
      { date: "10-24 Mai 2026", places: 5, total: 15, city: "Dakar", time: "9h-17h" },
      { date: "07-21 Juin 2026", places: 8, total: 15, city: "Abidjan", time: "9h-17h" },
    ],
    features: ["Réglementation locale", "Culture d'entreprise", "Accompagnement projet", "Réseau partenaires"]
  },
  {
    id: 4,
    category: "Internationale",
    title: "Entrepreneuriat VTC International",
    description: "Création et développement d'une entreprise de VTC à l'international.",
    duration: "25 heures",
    price: 890,
    level: "Entrepreneurs",
    rating: 4.9,
    students: 67,
    image: "https://images.unsplash.com/photo-1444653614773-995cb1ef9efa?w=800&h=500&fit=crop",
    badges: ["Business", "International"],
    sessions: [
      { date: "18-22 Mai 2026", places: 3, total: 12, city: "Casablanca", time: "9h-17h" },
    ],
    features: ["Business plan", "Gestion d'équipe", "Marketing digital", "Aspects juridiques"]
  },
  {
    id: 5,
    category: "E-learning",
    title: "Formation VTC - Module Théorique",
    description: "Préparez l'examen VTC à votre rythme avec nos modules interactifs.",
    duration: "20 heures",
    price: 390,
    level: "Débutant",
    rating: 4.8,
    students: 423,
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&h=500&fit=crop",
    badges: ["100% en ligne", "Accès illimité"],
    sessions: [
      { date: "Accès immédiat", places: "Illimité", total: 100, city: "En ligne", time: "24/7" },
    ],
    features: ["Vidéos interactives", "Quiz de validation", "Support 7j/7", "Certificat inclus"]
  },
  {
    id: 6,
    category: "E-learning",
    title: "Perfectionnement Anglais VTC",
    description: "Anglais professionnel pour chauffeurs VTC - Accueillez des clients internationaux.",
    duration: "15 heures",
    price: 290,
    level: "Intermédiaire",
    rating: 4.6,
    students: 178,
    image: "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=800&h=500&fit=crop",
    badges: ["Certification", "Langues"],
    sessions: [
      { date: "Accès immédiat", places: "Illimité", total: 100, city: "En ligne", time: "24/7" },
    ],
    features: ["Vocabulaire professionnel", "Mises en situation", "Exercices audio", "Certificat"]
  },
];

const stats = [
  { icon: Award, label: "Certifié Qualiopi", value: "Depuis 2020" },
  { icon: Users, label: "Élèves formés", value: "1250+" },
  { icon: Star, label: "Satisfaction", value: "4.9/5" },
  { icon: Trophy, label: "Taux de réussite", value: "96%" },
];

const Formations = () => {
  const [active, setActive] = useState("VTC");
  const filtered = formations.filter((f) => f.category === active);
  const activeCategory = categories.find(c => c.id === active);

  return (
    <div className="pb-24 px-4 pt-6 max-w-7xl mx-auto">
      {/* Header avec statistiques */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold mb-4">
          Nos <span className="text-primary">Formations</span>
        </h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Des programmes complets et certifiants pour réussir votre projet professionnel
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <Card key={idx} className="bg-secondary/30 border-primary/20">
              <CardContent className="p-4 text-center">
                <Icon className="w-6 h-6 text-primary mx-auto mb-2" />
                <p className="text-xl font-bold">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Segmented Control amélioré */}
      <div className="flex flex-wrap gap-2 justify-center mb-8">
        {categories.map((cat) => {
          const Icon = cat.icon;
          return (
            <button
              key={cat.id}
              onClick={() => setActive(cat.id)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                active === cat.id
                  ? "bg-primary text-white shadow-lg shadow-primary/30"
                  : "bg-secondary text-muted-foreground hover:bg-secondary/80"
              }`}
            >
              <Icon className="w-4 h-4" />
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Section description de catégorie */}
      <div className="bg-gradient-to-r from-primary/10 to-transparent rounded-xl p-4 mb-8">
        <div className="flex items-start gap-3">
          {activeCategory && (() => {
            const Icon = activeCategory.icon;
            return <Icon className="w-6 h-6 text-primary mt-0.5" />;
          })()}
          <div>
            <h2 className="font-semibold text-lg">
              {active === "VTC" && "Formation VTC Certifiée Qualiopi"}
              {active === "Internationale" && "Formation VTC Internationale"}
              {active === "E-learning" && "Formation à Distance - 100% en ligne"}
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              {active === "VTC" && "Préparez l'examen VTC avec notre programme complet. Formation éligible au CPF."}
              {active === "Internationale" && "Développez votre activité VTC à l'international avec nos formations adaptées."}
              {active === "E-learning" && "Formez-vous où et quand vous voulez avec nos modules interactifs."}
            </p>
          </div>
        </div>
      </div>

      {/* Formation Cards avec images */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map((f) => (
          <Card key={f.id} className="overflow-hidden hover:shadow-xl transition-all duration-300 border-primary/10 group">
            {/* Image avec overlay et animation */}
            <div className="relative h-52 overflow-hidden">
              <img 
                src={f.image} 
                alt={f.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
              
              {/* Badges en haut à droite */}
              <div className="absolute top-3 right-3 flex gap-2 z-10">
                {f.badges.map((badge, i) => (
                  <Badge key={i} variant="default" className="text-xs shadow-lg">
                    {badge}
                  </Badge>
                ))}
              </div>
              
              {/* Rating en bas à gauche */}
              <div className="absolute bottom-3 left-3 flex items-center gap-1 z-10 bg-black/50 backdrop-blur-sm px-2 py-1 rounded-full">
                <Star className="w-3.5 h-3.5 text-primary fill-primary" />
                <span className="text-xs text-white font-medium">{f.rating}</span>
                <span className="text-xs text-white/70">({f.students} avis)</span>
              </div>

              {/* Prix en bas à droite */}
              <div className="absolute bottom-3 right-3 z-10 bg-primary text-white px-3 py-1 rounded-full font-bold text-sm shadow-lg">
                {f.price.toLocaleString()} €
              </div>
            </div>

            <CardContent className="p-5">
              {/* Titre et description */}
              <h3 className="font-bold text-xl mb-2 line-clamp-1">{f.title}</h3>
              <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{f.description}</p>

              {/* Métriques */}
              <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-4 pb-4 border-b border-border">
                <span className="flex items-center gap-1">
                  <Clock className="w-4 h-4 text-primary" /> {f.duration}
                </span>
                <span className="flex items-center gap-1">
                  <BookOpen className="w-4 h-4 text-primary" /> {f.level}
                </span>
              </div>

              {/* Features */}
              <div className="flex flex-wrap gap-2 mb-4">
                {f.features.map((feature, i) => (
                  <span key={i} className="text-xs bg-secondary px-2 py-1 rounded-full flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3 text-primary" /> {feature}
                  </span>
                ))}
              </div>

              {/* Sessions avec plus de détails */}
              <div className="space-y-3 mb-4">
                <p className="text-sm font-semibold flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-primary" />
                  Prochaines sessions
                </p>
                {f.sessions.map((s, i) => {
                  const pct = typeof s.places === "number" ? ((s.total - s.places) / s.total) * 100 : 0;
                  const isUnlimited = s.places === "Illimité";
                  return (
                    <div key={i} className="bg-secondary/30 rounded-lg p-3 hover:bg-secondary/50 transition-colors">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <span className="flex items-center gap-1 text-sm font-medium">
                          <Calendar className="w-3.5 h-3.5 text-primary" /> {s.date}
                        </span>
                        <span className="flex items-center gap-1 text-xs text-muted-foreground">
                          <MapPin className="w-3 h-3" /> {s.city}
                        </span>
                      </div>
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground mb-2">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" /> {s.time}
                        </span>
                        <span className={isUnlimited ? "text-primary font-medium" : ""}>
                          {isUnlimited ? "📱 Accès immédiat" : `${s.places} place${s.places > 1 ? "s" : ""} restante${s.places > 1 ? "s" : ""}`}
                        </span>
                      </div>
                      {!isUnlimited && (
                        <>
                          <Progress value={pct} className="h-1.5" />
                          <p className="text-xs text-right text-muted-foreground mt-1">
                            {Math.round(pct)}% des places réservées
                          </p>
                        </>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* CTA Button */}
              <Button variant="gold" className="w-full group">
                S'inscrire maintenant
                <ChevronRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Section FAQ / Contact */}
      <Card className="mt-8 bg-gradient-to-r from-primary/5 to-transparent border-primary/20">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="font-bold text-lg mb-1">Vous avez des questions ?</h3>
              <p className="text-sm text-muted-foreground">
                Notre équipe est à votre disposition pour vous accompagner dans votre projet
              </p>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white">
                FAQ
              </Button>
              <Button variant="gold">
                Nous contacter
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Section financement */}
      <Card className="mt-4 bg-secondary/20">
        <CardContent className="p-6 text-center">
          <h3 className="font-semibold mb-2">Financements disponibles</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Nos formations sont éligibles au CPF, Pôle Emploi et autres dispositifs de financement
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-xs text-muted-foreground">
            <span>✓ CPF (Compte Personnel de Formation)</span>
            <span>✓ AIF (Aide Individuelle à la Formation)</span>
            <span>✓ Financement entreprise</span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
   
export default Formations;