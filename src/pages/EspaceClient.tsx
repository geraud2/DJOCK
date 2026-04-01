import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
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
  Home,
  Search,
  Briefcase,
  Clock,
  MapPin,
  DollarSign,
  TrendingUp,
  HelpCircle,
  Menu,
  X,
  LayoutDashboard,
  FolderOpen,
  Truck,
  Sparkles,
  Receipt,
  Headphones,
  ChevronDown
} from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { 
  Sidebar, 
  SidebarContent, 
  SidebarFooter, 
  SidebarHeader, 
  SidebarMenu, 
  SidebarMenuItem, 
  SidebarMenuButton,
  SidebarProvider,
  SidebarTrigger,
  SidebarInset
} from "@/components/ui/sidebar";

// Données mockées pour l'utilisateur
const userData = {
  name: "Client Test",
  email: "client@test.com",
  phone: "+221 77 123 45 67",
  avatar: "C"
};

// Données des formations recommandées
const recommendedFormations = [
  {
    id: 1,
    title: "Formation Initiale VTC – Préparation complète à l'examen et à l'exercice du métier",
    type: "Présentiel",
    duration: "7 Jours",
    price: 1500,
    badge: "VTC Pratique"
  },
  {
    id: 2,
    title: "Formation Continue VTC – Renouvellement de la carte professionnelle",
    type: "Présentiel",
    duration: "14 h",
    price: 160,
    badge: "Renouvellement"
  },
  {
    id: 3,
    title: "Clientèle privée : La méthode Pro pour doubler ses revenus VTC",
    type: "Présentiel",
    duration: "2 jours",
    price: 600,
    badge: "VTC Pratique"
  }
];

// Données des réservations récentes
const recentReservations = [
  { vehicle: "LEXUS E2147", date: "01/04 - 01/04/2026", status: "pending" },
  { vehicle: "LEXUS E2147", date: "01/04 - 01/04/2026", status: "pending" },
  { vehicle: "LEXUS E2147", date: "01/04 - 01/04/2026", status: "pending" }
];

// Données des demandes récentes
const recentRequests = [
  { date: "19/12/2025 15:23", status: "new", type: "Nouvelle" }
];

// Actions rapides
const quickActions = [
  { icon: BookOpen, label: "Catalogue formations", path: "/formations" },
  { icon: Car, label: "Louer un véhicule", path: "/location" },
  { icon: Sparkles, label: "Conciergerie", path: "/conciergerie" },
  { icon: Receipt, label: "Mes factures", path: "/factures" }
];

// Menu de navigation
const menuItems = [
  { icon: LayoutDashboard, label: "Tableau de bord", path: "/dashboard", active: true },
  { icon: BookOpen, label: "Formations", path: "/formations", subItems: ["Mes Formations", "Catalogue", "Nouveau"] },
  { icon: Car, label: "Services", path: "/services", subItems: ["Locations", "Conciergerie", "Réservations VTC"], counts: [3, 1, 1] },
  { icon: CreditCard, label: "Finance", path: "/finance", subItems: ["Factures"] },
  { icon: User, label: "Compte", path: "/account", subItems: ["Mon profil"] },
  { icon: Headphones, label: "Support", path: "/support" }
];

const EspaceClient = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [loginError, setLoginError] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(true);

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
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#1A1A2E] to-[#2A2A3E] p-4">
        <Card className="w-full max-w-md border-primary/20 shadow-2xl">
          <CardContent className="p-6">
            <div className="text-center mb-6">
              <div className="w-20 h-20 rounded-full bg-gradient-to-r from-primary to-primary/70 flex items-center justify-center mx-auto mb-4">
                <User className="w-10 h-10 text-white" />
              </div>
              <h1 className="text-2xl font-bold">DJOK PRESTIGE</h1>
              <p className="text-muted-foreground text-sm mt-1">Espace Client</p>
            </div>
            
            {loginError && (
              <div className="mb-4 p-3 bg-destructive/10 border border-destructive/20 rounded-lg flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-destructive" />
                <p className="text-xs text-destructive">{loginError}</p>
              </div>
            )}
            
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-1 block">Email</label>
                <Input
                  placeholder="client@test.com"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="bg-secondary/50"
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Mot de passe</label>
                <Input
                  placeholder="••••••••"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="bg-secondary/50"
                />
              </div>
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="rounded border-primary/30 text-primary"
                  />
                  Se souvenir de moi
                </label>
                <button type="button" className="text-sm text-primary hover:underline">
                  Mot de passe oublié ?
                </button>
              </div>
              <Button variant="gold" className="w-full" type="submit">
                Se connecter
              </Button>
            </form>
            
            <div className="mt-6 pt-4 border-t border-border text-center">
              <p className="text-xs text-muted-foreground mb-2">Compte démo :</p>
              <code className="text-xs bg-secondary px-2 py-1 rounded">
                client@test.com / test123
              </code>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Sidebar */}
      <div className="fixed inset-y-0 left-0 z-30 w-64 bg-card border-r border-border transform transition-transform duration-200 ease-in-out md:translate-x-0 -translate-x-full">
        {/* Logo */}
        <div className="p-6 border-b border-border">
          <h1 className="text-2xl font-bold">
            DJOK <span className="text-primary">PRESTIGE</span>
          </h1>
        </div>

        {/* User Info */}
        <div className="p-4 border-b border-border flex items-center gap-3">
          <Avatar className="w-10 h-10 bg-primary">
            <AvatarFallback>{userData.avatar}</AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="font-medium text-sm truncate">{userData.name}</p>
            <p className="text-xs text-muted-foreground truncate">{userData.email}</p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto p-4">
          {menuItems.map((item, idx) => (
            <div key={idx} className="mb-2">
              <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors">
                <item.icon className="w-4 h-4" />
                <span className="flex-1 text-left">{item.label}</span>
                {item.subItems && <ChevronDown className="w-3 h-3" />}
              </button>
              {item.subItems && (
                <div className="ml-6 mt-1 space-y-1">
                  {item.subItems.map((sub, subIdx) => (
                    <button
                      key={subIdx}
                      className="w-full flex items-center justify-between px-3 py-1.5 rounded-lg text-xs text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
                    >
                      <span>{sub}</span>
                      {item.counts && item.counts[subIdx] > 0 && (
                        <Badge variant="default" className="text-xs px-1.5">
                          {item.counts[subIdx]}
                        </Badge>
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* Footer Sidebar */}
        <div className="p-4 border-t border-border">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Déconnexion</span>
          </button>
          <div className="mt-4 text-center">
            <p className="text-xs text-muted-foreground">© 2026 DJOK PRESTIGE</p>
            <p className="text-xs text-muted-foreground">v1.0.0</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="md:ml-64">
        {/* Header */}
        <header className="sticky top-0 z-20 bg-background/80 backdrop-blur-sm border-b border-border px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-secondary"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input placeholder="Rechercher..." className="pl-9 w-64" />
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative">
              <Bell className="w-5 h-5 text-muted-foreground cursor-pointer hover:text-primary" />
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-primary text-white text-[10px] rounded-full flex items-center justify-center">
                3
              </span>
            </div>
            <div className="flex items-center gap-2 cursor-pointer">
              <Avatar className="w-8 h-8 bg-primary">
                <AvatarFallback>{userData.avatar}</AvatarFallback>
              </Avatar>
              <div className="hidden sm:block">
                <p className="text-sm font-medium">{userData.name}</p>
                <p className="text-xs text-muted-foreground">{userData.email}</p>
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="p-6">
          {/* Welcome Section */}
          <div className="mb-8">
            <h1 className="text-2xl font-bold">Tableau de bord</h1>
            <p className="text-muted-foreground">Bienvenue sur votre espace client</p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <Card>
              <CardContent className="p-4">
                <p className="text-sm text-muted-foreground mb-1">Formations totales</p>
                <p className="text-2xl font-bold">0</p>
                <Button variant="link" className="p-0 h-auto text-primary text-xs mt-2">
                  Voir toutes
                </Button>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <p className="text-sm text-muted-foreground mb-1">Formations actives</p>
                <p className="text-2xl font-bold">0</p>
                <Button variant="link" className="p-0 h-auto text-primary text-xs mt-2">
                  En découvrir plus
                </Button>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <p className="text-sm text-muted-foreground mb-1">Terminées</p>
                <p className="text-2xl font-bold">0</p>
                <div className="flex items-center gap-2 mt-2">
                  <Progress value={0} className="h-1.5 flex-1" />
                  <span className="text-xs text-muted-foreground">0%</span>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <p className="text-sm text-muted-foreground mb-1">Dépenses totales</p>
                <p className="text-2xl font-bold">0 €</p>
                <Button variant="link" className="p-0 h-auto text-primary text-xs mt-2">
                  Voir factures
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Formations Actives Section */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold">Formations actives</h2>
              <Button variant="link" className="text-primary">Voir toutes →</Button>
            </div>
            <Card className="bg-secondary/30">
              <CardContent className="p-8 text-center">
                <BookOpen className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
                <p className="text-muted-foreground">Aucune formation active</p>
                <Button variant="gold" className="mt-4">
                  Parcourir le catalogue
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Formations Recommandées */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold">Formations recommandées</h2>
              <Button variant="link" className="text-primary">Tout voir →</Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {recommendedFormations.map((formation) => (
                <Card key={formation.id} className="hover:shadow-lg transition-all">
                  <CardContent className="p-4">
                    <Badge variant="default" className="mb-2">{formation.type}</Badge>
                    <h3 className="font-semibold text-sm mb-1 line-clamp-2">{formation.title}</h3>
                    <p className="text-xs text-muted-foreground mb-3">{formation.duration}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-bold text-primary">{formation.price} €</span>
                      <Button size="sm" variant="gold">S'inscrire</Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Activités Récentes et Actions Rapides */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Activités Récentes */}
            <Card>
              <CardContent className="p-5">
                <h2 className="font-semibold mb-4">Activités récentes</h2>
                
                <div className="mb-4">
                  <p className="text-sm text-muted-foreground mb-2">Réservations récentes</p>
                  <div className="space-y-2">
                    {recentReservations.map((res, idx) => (
                      <div key={idx} className="flex items-center justify-between text-sm">
                        <span>{res.vehicle}</span>
                        <span className="text-muted-foreground text-xs">{res.date}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-sm text-muted-foreground mb-2">Demandes récentes</p>
                  <div className="flex items-center justify-between text-sm">
                    <span>{recentRequests[0].date}</span>
                    <Badge variant="destructive" className="text-xs">Nouvelle</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Actions Rapides */}
            <Card>
              <CardContent className="p-5">
                <h2 className="font-semibold mb-4">Actions rapides</h2>
                <div className="grid grid-cols-2 gap-3">
                  {quickActions.map((action, idx) => {
                    const Icon = action.icon;
                    return (
                      <Button
                        key={idx}
                        variant="outline"
                        className="flex flex-col items-center justify-center h-auto py-4 gap-2 border-primary/20 hover:border-primary"
                      >
                        <Icon className="w-5 h-5 text-primary" />
                        <span className="text-xs">{action.label}</span>
                      </Button>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Footer */}
          <div className="border-t border-border pt-4 mt-4 text-center text-xs text-muted-foreground">
            <p>© 2026 DJOK PRESTIGE. Tous droits réservés.</p>
            <div className="flex items-center justify-center gap-4 mt-2">
              <button className="hover:text-primary">Support</button>
              <button className="hover:text-primary">CGU</button>
              <button className="hover:text-primary">RGPD</button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default EspaceClient;