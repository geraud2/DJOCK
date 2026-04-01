import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  User, 
  LogOut, 
  BookOpen, 
  Car, 
  Calendar, 
  Mail,
  Phone,
  Award,
  Star,
  CreditCard,
  FileText,
  Settings,
  Bell,
  ChevronRight,
  CheckCircle2,
  AlertCircle,
  Download,
  Eye,
  MessageCircle,
  Gift,
  Search,
  LayoutDashboard,
  Sparkles,
  Receipt,
  Headphones,
  Home,
  Clock,
  MapPin,
  DollarSign,
  TrendingUp,
  HelpCircle,
  Menu,
  X,
  ChevronDown,
  Wallet,
  Briefcase,
  Truck,
  Shield,
  ExternalLink,
  PlusCircle,
  Filter,
  MoreVertical,
  Heart,
  Zap,
  Crown,
  Gem,
  Coins,
  ArrowUpRight,
  ArrowRight,
  CalendarDays,
  UserCheck,
  Globe,
  Video,
  Wifi,
  Coffee,
  Battery,
  Navigation,
  Luggage,
  Users,
  Plane,
  Hotel,
  Utensils,
  PartyPopper
} from "lucide-react";

// ==================== DONNÉES MOCKÉES ====================

const userData = {
  name: "Client Test",
  email: "client@test.com",
  phone: "+221 77 123 45 67",
  avatar: "CT",
  joinDate: "Janvier 2025",
  loyaltyPoints: 450,
  nextReward: 500,
  rank: "Bronze"
};

const stats = [
  { label: "Formations suivies", value: "3", icon: BookOpen, color: "from-blue-500 to-blue-600", trend: "+2", trendUp: true },
  { label: "Courses effectuées", value: "24", icon: Car, color: "from-green-500 to-green-600", trend: "+8", trendUp: true },
  { label: "Points fidélité", value: "450", icon: Star, color: "from-yellow-500 to-yellow-600", trend: "+50", trendUp: true },
  { label: "Économies", value: "245€", icon: Wallet, color: "from-purple-500 to-purple-600", trend: "-", trendUp: false }
];

const formationsActives = [
  {
    id: 1,
    title: "Formation VTC Complète",
    progress: 65,
    nextSession: "14 Avril 2026 • 14h00",
    instructor: "Marc Laurent",
    modules: 12,
    completedModules: 8,
    image: "🎓",
    color: "from-blue-500/20 to-blue-600/10"
  },
  {
    id: 2,
    title: "Perfectionnement Anglais",
    progress: 30,
    nextSession: "22 Avril 2026 • 10h00",
    instructor: "Sarah Johnson",
    modules: 8,
    completedModules: 2,
    image: "🇬🇧",
    color: "from-green-500/20 to-green-600/10"
  }
];

const upcomingSessions = [
  { title: "Module Théorique VTC", date: "Aujourd'hui", time: "14h00", duration: "2h", type: "En ligne", icon: Video },
  { title: "Pratique de Conduite", date: "15 Avril", time: "09h30", duration: "3h", type: "Présentiel", icon: Car },
  { title: "Anglais Professionnel", date: "18 Avril", time: "18h00", duration: "1h30", type: "E-learning", icon: Globe }
];

const recommendedFormations = [
  {
    id: 1,
    title: "Formation Initiale VTC",
    subtitle: "Préparation complète à l'examen",
    type: "Présentiel",
    duration: "7 Jours",
    price: 1500,
    oldPrice: 1800,
    badge: "Populaire",
    rating: 4.9,
    students: 342,
    image: "🎓",
    features: ["Certification Qualiopi", "Examen blanc", "Support 7j/7"]
  },
  {
    id: 2,
    title: "Formation Continue VTC",
    subtitle: "Renouvellement carte professionnelle",
    type: "Présentiel",
    duration: "14h",
    price: 160,
    badge: "Obligatoire",
    rating: 4.8,
    students: 156,
    image: "📚",
    features: ["Mise à jour réglementaire", "Attestation incluse"]
  },
  {
    id: 3,
    title: "Clientèle Privée Pro",
    subtitle: "Doubler ses revenus VTC",
    type: "Présentiel",
    duration: "2 jours",
    price: 600,
    badge: "Expert",
    rating: 4.9,
    students: 89,
    image: "💎",
    features: ["Marketing digital", "Fidélisation client", "Business plan"]
  },
  {
    id: 4,
    title: "Anglais Professionnel VTC",
    subtitle: "Accueillir des clients internationaux",
    type: "E-learning",
    duration: "15h",
    price: 290,
    badge: "Certifiant",
    rating: 4.7,
    students: 178,
    image: "🇬🇧",
    features: ["Vocabulaire technique", "Mises en situation", "Certificat"]
  }
];

const recentReservations = [
  { 
    id: 1, 
    vehicle: "Mercedes Classe E", 
    plate: "AB-123-CD",
    date: "15 Avril 2026", 
    time: "14h30",
    from: "Paris 8e", 
    to: "Aéroport CDG",
    price: 45,
    status: "confirmée",
    driver: "Mohammed",
    image: "🚗"
  },
  { 
    id: 2, 
    vehicle: "Tesla Model 3", 
    plate: "XY-789-ZW",
    date: "20 Avril 2026", 
    time: "08h00",
    from: "Nanterre", 
    to: "Roissy CDG",
    price: 68,
    status: "en attente",
    driver: "À confirmer",
    image: "⚡"
  }
];

const locationVehicles = [
  {
    id: 1,
    name: "Tesla Model 3",
    type: "Électrique",
    price: 89,
    per: "jour",
    passengers: 4,
    luggage: 2,
    features: ["Autonomie 500km", "Toit panoramique", "Accélération 3.3s"],
    available: true,
    image: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=400&h=300&fit=crop",
    rating: 4.9
  },
  {
    id: 2,
    name: "Mercedes Classe E",
    type: "Berline Premium",
    price: 129,
    per: "jour",
    passengers: 4,
    luggage: 3,
    features: ["Cuir nappa", "Climatisation 4 zones", "Suspension pilotée"],
    available: true,
    image: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=400&h=300&fit=crop",
    rating: 4.8
  },
  {
    id: 3,
    name: "Mercedes Classe V",
    type: "VAN Prestige",
    price: 189,
    per: "jour",
    passengers: 7,
    luggage: 5,
    features: ["7 places", "Toit ouvrant", "Système audio premium"],
    available: false,
    image: "https://images.unsplash.com/photo-1566473965997-3de9c817e938?w=400&h=300&fit=crop",
    rating: 4.9
  }
];

const conciergeServices = [
  { icon: Plane, name: "Transferts VIP", description: "Accueil aéroport avec pancarte", price: "Sur devis" },
  { icon: Hotel, name: "Réservation Hôtels", description: "Meilleurs établissements", price: "Sur devis" },
  { icon: Utensils, name: "Restaurants Étoilés", description: "Tables prestigieuses", price: "Sur devis" },
  { icon: PartyPopper, name: "Événements Privés", description: "Organisation sur mesure", price: "Sur devis" }
];

const invoices = [
  { id: "INV-2026-001", date: "15/03/2026", amount: 1290, status: "payée", description: "Formation VTC Complète" },
  { id: "INV-2026-002", date: "20/02/2026", amount: 89, status: "payée", description: "Location Tesla - 1 jour" },
  { id: "INV-2026-003", date: "10/01/2026", amount: 45, status: "payée", description: "VTC Paris → Orly" }
];

const notifications = [
  { id: 1, title: "Réservation confirmée", message: "Votre VTC du 15 Avril a été confirmé", time: "Il y a 2h", read: false, icon: CheckCircle2 },
  { id: 2, title: "Nouveau module disponible", message: "Module 5 : Réglementation VTC disponible", time: "Hier", read: false, icon: BookOpen },
  { id: 3, title: "Promotion exceptionnelle", message: "-20% sur la formation Anglais", time: "Il y a 3 jours", read: true, icon: Gift }
];

// ==================== COMPOSANTS ====================

const EspaceClient = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [activeTab, setActiveTab] = useState("dashboard");
  const [showNotifications, setShowNotifications] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const logged = localStorage.getItem("djok_logged_in");
    if (logged === "true") setIsLoggedIn(true);
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && password) {
      if (email === "client@test.com" && password === "test123") {
        localStorage.setItem("djok_logged_in", "true");
        localStorage.setItem("djok_user_email", email);
        localStorage.setItem("djok_user_name", "Client Test");
        localStorage.setItem("djok_user_phone", "+221 77 123 45 67");
        setIsLoggedIn(true);
        setLoginError("");
        setActiveTab("dashboard");
      } else {
        setLoginError("Email ou mot de passe incorrect");
      }
    } else {
      setLoginError("Veuillez remplir tous les champs");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("djok_logged_in");
    localStorage.removeItem("djok_user_email");
    localStorage.removeItem("djok_user_name");
    localStorage.removeItem("djok_user_phone");
    setIsLoggedIn(false);
    setEmail("");
    setPassword("");
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0A0A1A] via-[#1A1A2E] to-[#0F0F1F] p-4">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=1920&h=1080&fit=crop')] bg-cover bg-center opacity-10" />
        <Card className="w-full max-w-md border-primary/20 shadow-2xl bg-card/95 backdrop-blur-sm relative z-10">
          <CardContent className="p-8">
            <div className="text-center mb-8">
              <div className="w-24 h-24 rounded-full bg-gradient-to-r from-primary to-primary/70 flex items-center justify-center mx-auto mb-4 shadow-lg shadow-primary/30">
                <Crown className="w-12 h-12 text-white" />
              </div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-white to-primary bg-clip-text text-transparent">
                DJOK PRESTIGE
              </h1>
              <p className="text-muted-foreground text-sm mt-2">Espace Client Privé</p>
            </div>
            
            {loginError && (
              <div className="mb-4 p-3 bg-destructive/10 border border-destructive/20 rounded-xl flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-destructive" />
                <p className="text-xs text-destructive">{loginError}</p>
              </div>
            )}
            
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Email</label>
                <Input
                  placeholder="client@test.com"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="bg-secondary/50 border-primary/20 focus:border-primary"
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Mot de passe</label>
                <Input
                  placeholder="••••••••"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="bg-secondary/50 border-primary/20 focus:border-primary"
                />
              </div>
              <Button variant="gold" className="w-full py-6 text-base" type="submit">
                Se connecter
              </Button>
            </form>
            
            <div className="mt-6 pt-4 border-t border-border text-center">
              <p className="text-xs text-muted-foreground mb-2">Compte démo</p>
              <code className="text-xs bg-secondary/50 px-3 py-1.5 rounded-lg">
                client@test.com / test123
              </code>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // ==================== RENDU DES PAGES ====================

  const renderDashboard = () => (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Hero Section avec profil */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-primary/20 via-primary/5 to-transparent p-6">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
        <div className="relative z-10 flex items-center gap-4">
          <Avatar className="w-16 h-16 border-2 border-primary shadow-lg">
            <AvatarFallback className="bg-gradient-to-r from-primary to-primary/70 text-white text-xl">
              {userData.avatar}
            </AvatarFallback>
          </Avatar>
          <div>
            <h2 className="text-2xl font-bold">Bonjour, {userData.name}</h2>
            <p className="text-muted-foreground">Membre depuis {userData.joinDate}</p>
            <div className="flex items-center gap-2 mt-1">
              <Badge variant="default" className="gap-1">
                <Star className="w-3 h-3" /> {userData.rank}
              </Badge>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <Card key={i} className="group hover:shadow-xl transition-all duration-300 overflow-hidden">
              <CardContent className="p-4 relative">
                <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-5 transition-opacity`} />
                <div className="relative">
                  <div className="flex items-center justify-between mb-2">
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    {stat.trend && (
                      <Badge variant={stat.trendUp ? "default" : "outline"} className="text-[10px]">
                        {stat.trendUp ? "↑" : "↓"} {stat.trend}
                      </Badge>
                    )}
                  </div>
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Programme fidélité */}
      <Card className="bg-gradient-to-r from-primary/10 to-primary/5 border-primary/20">
        <CardContent className="p-5">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                <Gift className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold">Programme fidélité</h3>
                <p className="text-sm text-muted-foreground">Gagnez des points à chaque réservation</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-3xl font-bold text-primary">{userData.loyaltyPoints} pts</p>
              <p className="text-xs text-muted-foreground">{userData.nextReward - userData.loyaltyPoints} pts avant prochaine récompense</p>
            </div>
          </div>
          <Progress value={(userData.loyaltyPoints / userData.nextReward) * 100} className="h-2 mt-4" />
        </CardContent>
      </Card>

      {/* Formations actives */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-lg flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-primary" />
            Mes formations en cours
          </h3>
          <button onClick={() => setActiveTab("formations")} className="text-sm text-primary flex items-center gap-1 hover:gap-2 transition-all">
            Voir tout <ArrowRight className="w-3 h-3" />
          </button>
        </div>
        <div className="space-y-4">
          {formationsActives.map((formation) => (
            <Card key={formation.id} className="overflow-hidden group hover:shadow-xl transition-all duration-300">
              <div className={`h-1 bg-gradient-to-r ${formation.color.replace('/20', '').replace('/10', '')}`} />
              <CardContent className="p-5">
                <div className="flex gap-4">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center text-3xl">
                    {formation.image}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between flex-wrap gap-2 mb-2">
                      <h4 className="font-semibold">{formation.title}</h4>
                      <Badge variant="default">En cours</Badge>
                    </div>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground mb-3">
                      <span className="flex items-center gap-1"><User className="w-3 h-3" /> {formation.instructor}</span>
                      <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {formation.nextSession}</span>
                    </div>
                    <div className="mb-2">
                      <div className="flex justify-between text-xs mb-1">
                        <span>Progression</span>
                        <span className="text-primary">{formation.progress}%</span>
                      </div>
                      <Progress value={formation.progress} className="h-2" />
                    </div>
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>{formation.completedModules}/{formation.modules} modules complétés</span>
                      <Button size="sm" variant="link" className="p-0 h-auto text-primary">
                        Continuer <ChevronRight className="w-3 h-3 ml-1" />
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Prochaines sessions */}
      <div>
        <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
          <Calendar className="w-5 h-5 text-primary" />
          Prochaines sessions
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {upcomingSessions.map((session, i) => {
            const Icon = session.icon;
            return (
              <Card key={i} className="group hover:border-primary/40 transition-all">
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-sm">{session.title}</h4>
                      <p className="text-xs text-muted-foreground mt-1">{session.date} • {session.time}</p>
                      <div className="flex items-center justify-between mt-2">
                        <Badge variant="outline" className="text-[10px]">{session.type}</Badge>
                        <span className="text-xs text-muted-foreground">{session.duration}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Actions rapides */}
      <div>
        <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
          <Zap className="w-5 h-5 text-primary" />
          Actions rapides
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { icon: BookOpen, label: "Catalogue", color: "from-blue-500 to-blue-600", action: "catalogue" },
            { icon: Car, label: "Réserver VTC", color: "from-green-500 to-green-600", action: "vtc" },
            { icon: Truck, label: "Louer", color: "from-purple-500 to-purple-600", action: "location" },
            { icon: Sparkles, label: "Conciergerie", color: "from-orange-500 to-orange-600", action: "conciergerie" },
            { icon: Receipt, label: "Factures", color: "from-red-500 to-red-600", action: "factures" },
            { icon: Headphones, label: "Support", color: "from-cyan-500 to-cyan-600", action: "support" },
            { icon: Settings, label: "Mon profil", color: "from-gray-500 to-gray-600", action: "profil" },
            { icon: Gift, label: "Fidélité", color: "from-yellow-500 to-yellow-600", action: "dashboard" }
          ].map((action, idx) => {
            const Icon = action.icon;
            return (
              <button
                key={idx}
                onClick={() => setActiveTab(action.action)}
                className="group relative overflow-hidden rounded-xl p-4 bg-secondary/50 hover:bg-secondary transition-all"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${action.color} opacity-0 group-hover:opacity-10 transition-opacity`} />
                <div className="relative flex flex-col items-center gap-2">
                  <Icon className="w-6 h-6 text-primary" />
                  <span className="text-xs font-medium">{action.label}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );

  const renderFormations = () => (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h1 className="text-2xl font-bold">Mes Formations</h1>
        <p className="text-muted-foreground">Gérez vos formations et accédez à vos cours</p>
      </div>

      {formationsActives.length > 0 ? (
        <div className="space-y-4">
          {formationsActives.map((formation) => (
            <Card key={formation.id} className="overflow-hidden">
              <div className={`h-1 bg-gradient-to-r ${formation.color.replace('/20', '').replace('/10', '')}`} />
              <CardContent className="p-5">
                <div className="flex gap-4">
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center text-3xl">
                    {formation.image}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between flex-wrap gap-2 mb-2">
                      <h3 className="font-semibold text-lg">{formation.title}</h3>
                      <Badge variant="default">En cours</Badge>
                    </div>
                    <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-3">
                      <span className="flex items-center gap-1"><User className="w-4 h-4" /> {formation.instructor}</span>
                      <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> Prochaine session : {formation.nextSession}</span>
                    </div>
                    <div className="mb-3">
                      <div className="flex justify-between text-sm mb-1">
                        <span>Progression</span>
                        <span className="text-primary font-semibold">{formation.progress}%</span>
                      </div>
                      <Progress value={formation.progress} className="h-2" />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">{formation.completedModules}/{formation.modules} modules complétés</span>
                      <Button variant="gold" size="sm">Continuer la formation</Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="bg-secondary/30">
          <CardContent className="p-12 text-center">
            <BookOpen className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Aucune formation active</h3>
            <p className="text-muted-foreground mb-6">Vous n'avez pas encore de formation inscrite</p>
            <Button variant="gold" onClick={() => setActiveTab("catalogue")}>
              Parcourir le catalogue
            </Button>
          </CardContent>
        </Card>
      )}

      <div className="bg-secondary/20 rounded-xl p-5">
        <h3 className="font-semibold mb-3">📌 Statut des formations</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
            <span className="text-muted-foreground"><strong className="text-foreground">Active</strong> : Accès immédiat à la formation</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
            <span className="text-muted-foreground"><strong className="text-foreground">En attente</strong> : Inscription en cours de traitement</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
            <span className="text-muted-foreground"><strong className="text-foreground">Expirée</strong> : Accès terminé</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-blue-500" />
            <span className="text-muted-foreground"><strong className="text-foreground">Terminée</strong> : Formation complétée</span>
          </div>
        </div>
      </div>
    </div>
  );

  const renderCatalogue = () => (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h1 className="text-2xl font-bold">Catalogue des formations</h1>
        <p className="text-muted-foreground">Découvrez et inscrivez-vous à nos formations</p>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2">
        {["Toutes", "Présentiel", "E-learning", "Mixte"].map((filter) => (
          <Button key={filter} variant={filter === "Toutes" ? "gold" : "outline"} size="sm" className="rounded-full">
            {filter}
          </Button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4">
        {recommendedFormations.map((formation) => (
          <Card key={formation.id} className="group hover:shadow-xl transition-all duration-300 overflow-hidden">
            <CardContent className="p-5">
              <div className="flex gap-4">
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center text-3xl">
                  {formation.image}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 flex-wrap mb-2">
                    <h3 className="font-semibold text-lg">{formation.title}</h3>
                    <Badge variant="default" className="text-[10px]">{formation.badge}</Badge>
                    <div className="flex items-center gap-1 ml-auto">
                      <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                      <span className="text-sm font-medium">{formation.rating}</span>
                      <span className="text-xs text-muted-foreground">({formation.students})</span>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">{formation.subtitle}</p>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground mb-3">
                    <Badge variant="outline">{formation.type}</Badge>
                    <span>•</span>
                    <span>{formation.duration}</span>
                  </div>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {formation.features.map((feature, i) => (
                      <span key={i} className="text-xs bg-secondary px-2 py-1 rounded-full flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3 text-primary" /> {feature}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-2xl font-bold text-primary">{formation.price}€</span>
                      {formation.oldPrice && (
                        <span className="text-sm line-through text-muted-foreground ml-2">{formation.oldPrice}€</span>
                      )}
                      <p className="text-xs text-muted-foreground">TTC</p>
                    </div>
                    <Button variant="gold">S'inscrire</Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );

  const renderServices = () => (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h1 className="text-2xl font-bold">Services</h1>
        <p className="text-muted-foreground">Vos réservations et demandes de services</p>
      </div>

      <Tabs defaultValue="vtc" className="w-full">
        <TabsList className="grid w-full grid-cols-3 bg-secondary">
          <TabsTrigger value="vtc">🚗 VTC</TabsTrigger>
          <TabsTrigger value="location">🚙 Location</TabsTrigger>
          <TabsTrigger value="conciergerie">✨ Conciergerie</TabsTrigger>
        </TabsList>

        <TabsContent value="vtc" className="space-y-4 mt-4">
          {recentReservations.map((res) => (
            <Card key={res.id}>
              <CardContent className="p-5">
                <div className="flex gap-4">
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center text-2xl">
                    {res.image}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between flex-wrap gap-2 mb-2">
                      <h3 className="font-semibold">{res.vehicle}</h3>
                      <Badge variant={res.status === "confirmée" ? "default" : "destructive"}>{res.status}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">{res.plate}</p>
                    <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {res.date} à {res.time}</span>
                      <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {res.from} → {res.to}</span>
                      <span className="flex items-center gap-1"><User className="w-3 h-3" /> Chauffeur : {res.driver}</span>
                      <span className="flex items-center gap-1"><DollarSign className="w-3 h-3" /> {res.price}€</span>
                    </div>
                    <div className="flex gap-2 mt-3">
                      <Button size="sm" variant="outline" className="text-xs">Modifier</Button>
                      <Button size="sm" variant="outline" className="text-xs text-destructive hover:text-destructive">Annuler</Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
          <Button variant="gold" className="w-full">
            <PlusCircle className="w-4 h-4 mr-2" />
            Nouvelle réservation VTC
          </Button>
        </TabsContent>

        <TabsContent value="location" className="space-y-4 mt-4">
          {locationVehicles.map((vehicle) => (
            <Card key={vehicle.id} className={`overflow-hidden ${!vehicle.available ? "opacity-60" : ""}`}>
              <div className="relative h-40 overflow-hidden">
                <img src={vehicle.image} alt={vehicle.name} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-3 left-3 text-white">
                  <p className="text-sm font-semibold">{vehicle.name}</p>
                  <p className="text-xs">{vehicle.type}</p>
                </div>
                <Badge variant="default" className="absolute top-3 right-3">
                  {vehicle.price}€/{vehicle.per}
                </Badge>
              </div>
              <CardContent className="p-4">
                <div className="flex items-center gap-3 mb-3">
                  <div className="flex items-center gap-1 text-xs">
                    <Users className="w-3 h-3 text-primary" /> {vehicle.passengers} pers.
                  </div>
                  <div className="flex items-center gap-1 text-xs">
                    <Luggage className="w-3 h-3 text-primary" /> {vehicle.luggage} bagages
                  </div>
                  <div className="flex items-center gap-1 text-xs ml-auto">
                    <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" /> {vehicle.rating}
                  </div>
                </div>
                <div className="flex flex-wrap gap-1 mb-3">
                  {vehicle.features.map((feature, i) => (
                    <span key={i} className="text-[10px] bg-secondary px-2 py-0.5 rounded-full">{feature}</span>
                  ))}
                </div>
                <Button variant={vehicle.available ? "gold" : "outline"} className="w-full" disabled={!vehicle.available}>
                  {vehicle.available ? "Réserver maintenant" : "Indisponible"}
                </Button>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="conciergerie" className="space-y-4 mt-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {conciergeServices.map((service, i) => {
              const Icon = service.icon;
              return (
                <Card key={i} className="group hover:border-primary/40 transition-all">
                  <CardContent className="p-4 text-center">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <h4 className="font-semibold">{service.name}</h4>
                    <p className="text-xs text-muted-foreground mt-1">{service.description}</p>
                    <p className="text-sm text-primary font-semibold mt-2">{service.price}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
          <Button variant="gold" className="w-full">
            <Sparkles className="w-4 h-4 mr-2" />
            Demander un devis personnalisé
          </Button>
        </TabsContent>
      </Tabs>
    </div>
  );

  const renderFactures = () => (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h1 className="text-2xl font-bold">Mes factures</h1>
        <p className="text-muted-foreground">Consultez l'historique de vos paiements</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Card className="bg-gradient-to-br from-primary/10 to-transparent">
          <CardContent className="p-5 text-center">
            <Receipt className="w-8 h-8 text-primary mx-auto mb-2" />
            <p className="text-2xl font-bold">{invoices.length}</p>
            <p className="text-xs text-muted-foreground">Factures payées</p>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-primary/10 to-transparent">
          <CardContent className="p-5 text-center">
            <Wallet className="w-8 h-8 text-primary mx-auto mb-2" />
            <p className="text-2xl font-bold">{invoices.reduce((sum, inv) => sum + inv.amount, 0)}€</p>
            <p className="text-xs text-muted-foreground">Total dépensé</p>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-3">
        {invoices.map((invoice) => (
          <Card key={invoice.id} className="group hover:shadow-md transition-all">
            <CardContent className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <FileText className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-sm">{invoice.description}</p>
                  <p className="text-xs text-muted-foreground">{invoice.id} • {invoice.date}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-semibold">{invoice.amount}€</p>
                <Badge variant="default" className="text-[10px]">{invoice.status}</Badge>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Button variant="outline" className="w-full border-primary/30 text-primary">
        <Download className="w-4 h-4 mr-2" />
        Télécharger toutes les factures
      </Button>
    </div>
  );

  const renderSupport = () => (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h1 className="text-2xl font-bold">Support</h1>
        <p className="text-muted-foreground">Contactez notre équipe pour toute assistance</p>
      </div>

      <Card>
        <CardContent className="p-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Type de demande</label>
              <select className="w-full rounded-xl border border-border bg-background px-4 py-2.5">
                <option>Question sur mes formations</option>
                <option>Problème de réservation</option>
                <option>Facturation</option>
                <option>Autre</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">Sujet</label>
              <Input placeholder="Sujet de votre demande" />
            </div>
          </div>
          <div>
            <label className="text-sm font-medium mb-2 block">Message</label>
            <textarea 
              rows={5} 
              className="w-full rounded-xl border border-border bg-background px-4 py-2.5 resize-none"
              placeholder="Décrivez votre demande en détail..."
            />
          </div>
          <Button variant="gold" className="w-full">Envoyer ma demande</Button>
        </CardContent>
      </Card>

      <div className="grid grid-cols-2 gap-3">
        <Card className="text-center hover:border-primary/40 transition-all">
          <CardContent className="p-4">
            <Phone className="w-6 h-6 text-primary mx-auto mb-2" />
            <p className="font-medium text-sm">01 76 38 00 17</p>
            <p className="text-[10px] text-muted-foreground">Lun-Ven 9h-19h</p>
          </CardContent>
        </Card>
        <Card className="text-center hover:border-primary/40 transition-all">
          <CardContent className="p-4">
            <Mail className="w-6 h-6 text-primary mx-auto mb-2" />
            <p className="font-medium text-sm">support@djokprestige.com</p>
            <p className="text-[10px] text-muted-foreground">Réponse sous 24h</p>
          </CardContent>
        </Card>
      </div>

      <div>
        <h3 className="font-semibold mb-3">📖 Questions fréquentes</h3>
        <div className="space-y-2">
          {[
            "Comment accéder à mes formations ?",
            "Comment modifier ou annuler une réservation ?",
            "Comment télécharger une facture ?",
            "Quel est le délai de réponse du support ?"
          ].map((faq, i) => (
            <Card key={i} className="cursor-pointer hover:border-primary/40 transition-all">
              <CardContent className="p-3 flex items-center justify-between">
                <span className="text-sm">{faq}</span>
                <ChevronRight className="w-4 h-4 text-muted-foreground" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );

  const renderProfil = () => (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h1 className="text-2xl font-bold">Mon profil</h1>
        <p className="text-muted-foreground">Gérez vos informations personnelles</p>
      </div>

      <div className="flex justify-center">
        <div className="relative">
          <Avatar className="w-28 h-28 border-4 border-primary shadow-xl">
            <AvatarFallback className="bg-gradient-to-r from-primary to-primary/70 text-white text-3xl">
              {userData.avatar}
            </AvatarFallback>
          </Avatar>
          <button className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center shadow-lg">
            <Settings className="w-4 h-4" />
          </button>
        </div>
      </div>

      <Card>
        <CardContent className="p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-border pb-3">
            <div>
              <p className="text-xs text-muted-foreground">Nom complet</p>
              <p className="font-medium">{userData.name}</p>
            </div>
            <Button variant="ghost" size="sm">Modifier</Button>
          </div>
          <div className="flex items-center justify-between border-b border-border pb-3">
            <div>
              <p className="text-xs text-muted-foreground">Email</p>
              <p className="font-medium">{userData.email}</p>
            </div>
            <Button variant="ghost" size="sm">Modifier</Button>
          </div>
          <div className="flex items-center justify-between border-b border-border pb-3">
            <div>
              <p className="text-xs text-muted-foreground">Téléphone</p>
              <p className="font-medium">{userData.phone}</p>
            </div>
            <Button variant="ghost" size="sm">Modifier</Button>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground">Membre depuis</p>
              <p className="font-medium">{userData.joinDate}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Button variant="outline" className="w-full border-destructive text-destructive hover:bg-destructive/10" onClick={handleLogout}>
        <LogOut className="w-4 h-4 mr-2" />
        Déconnexion
      </Button>
    </div>
  );

  // ==================== RENDU PRINCIPAL AVEC BOTTOM NAVIGATION ====================

  const bottomNavItems = [
    { id: "dashboard", icon: Home, label: "Accueil" },
    { id: "formations", icon: BookOpen, label: "Formations" },
    { id: "catalogue", icon: Search, label: "Catalogue" },
    { id: "services", icon: Briefcase, label: "Services" },
    { id: "profil", icon: User, label: "Profil" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/20 pb-20">
      {/* Header Premium */}
      <header className="sticky top-0 z-30 bg-background/95 backdrop-blur-xl border-b border-border/50 px-5 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Crown className="w-6 h-6 text-primary" />
            <h1 className="text-xl font-bold bg-gradient-to-r from-white to-primary bg-clip-text text-transparent">
              DJOK PRESTIGE
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <button 
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative p-2 rounded-full hover:bg-secondary transition-colors"
              >
                <Bell className="w-5 h-5 text-muted-foreground" />
                {notifications.filter(n => !n.read).length > 0 && (
                  <span className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full animate-pulse" />
                )}
              </button>
              
              {showNotifications && (
                <div className="absolute top-12 right-0 w-80 bg-card border border-border rounded-2xl shadow-xl z-50 overflow-hidden">
                  <div className="p-3 border-b border-border">
                    <h3 className="font-semibold">Notifications</h3>
                  </div>
                  <div className="max-h-96 overflow-y-auto">
                    {notifications.map((notif) => {
                      const Icon = notif.icon;
                      return (
                        <div key={notif.id} className={`p-3 border-b border-border/50 hover:bg-secondary/50 transition-colors ${!notif.read ? "bg-primary/5" : ""}`}>
                          <div className="flex gap-3">
                            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                              <Icon className="w-4 h-4 text-primary" />
                            </div>
                            <div className="flex-1">
                              <p className="text-sm font-medium">{notif.title}</p>
                              <p className="text-xs text-muted-foreground">{notif.message}</p>
                              <p className="text-[10px] text-muted-foreground mt-1">{notif.time}</p>
                            </div>
                            {!notif.read && <div className="w-2 h-2 rounded-full bg-primary" />}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
            <Avatar className="w-9 h-9 cursor-pointer ring-2 ring-primary/20" onClick={() => setActiveTab("profil")}>
              <AvatarFallback className="bg-gradient-to-r from-primary to-primary/70 text-white text-sm">
                {userData.avatar}
              </AvatarFallback>
            </Avatar>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="p-5 max-w-7xl mx-auto">
        {activeTab === "dashboard" && renderDashboard()}
        {activeTab === "formations" && renderFormations()}
        {activeTab === "catalogue" && renderCatalogue()}
        {activeTab === "services" && renderServices()}
        {activeTab === "factures" && renderFactures()}
        {activeTab === "support" && renderSupport()}
        {activeTab === "profil" && renderProfil()}
        {(activeTab === "vtc" || activeTab === "location" || activeTab === "conciergerie") && renderServices()}
      </main>

      {/* Bottom Navigation Premium */}
      <nav className="fixed bottom-0 left-0 right-0 bg-background/95 backdrop-blur-xl border-t border-border/50 py-2 px-4 z-30">
        <div className="flex items-center justify-around max-w-md mx-auto">
          {bottomNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`relative flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-all duration-300 ${
                  isActive 
                    ? "text-primary" 
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {isActive && (
                  <div className="absolute -top-2 w-1 h-1 rounded-full bg-primary" />
                )}
                <Icon className={`w-5 h-5 transition-transform ${isActive ? "scale-110" : ""}`} />
                <span className="text-[10px] font-medium">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
};

export default EspaceClient;