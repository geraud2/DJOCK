import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { 
  Car, 
  Zap, 
  Crown, 
  Sparkles, 
  MapPin, 
  Calendar, 
  Send,
  Users,
  Luggage,
  Clock,
  Phone,
  Mail,
  Star,
  Wifi,
  Coffee,
  Battery,
  Shield,
  Gift,
  PartyPopper,
  Plane,
  Hotel,
  Utensils,
  CheckCircle2,
  ArrowRight
} from "lucide-react";

const vehicles = [
  { 
    name: "Tesla Model 3", 
    type: "Électrique", 
    icon: Zap, 
    available: true,
    price: "89€/jour",
    passengers: 4,
    luggage: 2,
    features: ["100% électrique", "Autonomie 500km", "Toit panoramique"],
    image: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800&h=500&fit=crop",
    rating: 4.9
  },
  { 
    name: "Mercedes Classe E", 
    type: "Berline Premium", 
    icon: Crown, 
    available: true,
    price: "129€/jour",
    passengers: 4,
    luggage: 3,
    features: ["Cuir nappa", "Climatisation 4 zones", "Suspension pilotée"],
    image: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=800&h=500&fit=crop",
    rating: 4.8
  },
  { 
    name: "Mercedes Classe V", 
    type: "VAN Prestige", 
    icon: Car, 
    available: false,
    price: "189€/jour",
    passengers: 7,
    luggage: 5,
    features: ["7 places", "Toit ouvrant", "Système audio premium"],
    image: "https://images.unsplash.com/photo-1566473965997-3de9c817e938?w=800&h=500&fit=crop",
    rating: 4.9
  },
  {
    name: "BMW i7",
    type: "Électrique Luxe",
    icon: Zap,
    available: true,
    price: "159€/jour",
    passengers: 4,
    luggage: 3,
    features: ["Autonomie 600km", "Écrans arrière", "Massage sièges"],
    image: "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?w=800&h=500&fit=crop",
    rating: 5.0
  },
  {
    name: "Porsche Cayenne",
    type: "SUV Premium",
    icon: Crown,
    available: true,
    price: "199€/jour",
    passengers: 5,
    luggage: 4,
    features: ["4x4 permanent", "Toit panoramique", "Cuir sport"],
    image: "https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?w=800&h=500&fit=crop",
    rating: 4.9
  }
];

const conciergeServices = [
  { icon: Plane, name: "Transferts VIP", description: "Accueil aéroport avec pancarte, voiture de luxe" },
  { icon: Hotel, name: "Réservation Hôtels", description: "Meilleurs établissements, surclassement négocié" },
  { icon: Utensils, name: "Restaurants Étoilés", description: "Tables prestigieuses, dernières places" },
  { icon: PartyPopper, name: "Événements Privés", description: "Organisation sur mesure, lieux d'exception" },
  { icon: Gift, name: "Cadeaux d'Affaires", description: "Panier cadeau, expériences uniques" },
  { icon: Sparkles, name: "Service Personnalisé", description: "Toutes vos demandes sur mesure" }
];

const Services = () => {
  const [activeTab, setActiveTab] = useState<"vtc" | "location" | "conciergerie">("vtc");
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => setFormSubmitted(false), 3000);
  };

  return (
    <div className="pb-24 px-4 pt-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold mb-4">
          Nos <span className="text-primary">Services</span>
        </h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Des prestations haut de gamme pour tous vos besoins de mobilité et de bien-être
        </p>
      </div>

      {/* Tabs améliorés */}
      <div className="flex flex-wrap gap-2 justify-center mb-8">
        {[
          { key: "vtc" as const, label: "Réservation VTC", icon: Car, desc: "Transport avec chauffeur" },
          { key: "location" as const, label: "Location de Véhicules", icon: Crown, desc: "Véhicules premium" },
          { key: "conciergerie" as const, label: "Conciergerie", icon: Sparkles, desc: "Services sur mesure" },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`flex flex-col items-center px-6 py-3 rounded-xl transition-all ${
              activeTab === tab.key
                ? "bg-primary text-white shadow-lg shadow-primary/30 scale-105"
                : "bg-secondary text-muted-foreground hover:bg-secondary/80"
            }`}
          >
            <tab.icon className="w-5 h-5 mb-1" />
            <span className="text-sm font-medium">{tab.label}</span>
            <span className="text-xs opacity-80">{tab.desc}</span>
          </button>
        ))}
      </div>

      {/* Contenu VTC */}
      {activeTab === "vtc" && (
        <div className="space-y-6">
          {/* Bannière promo */}
          <Card className="bg-gradient-to-r from-primary/10 to-transparent border-primary/20">
            <CardContent className="p-5">
              <div className="flex items-center justify-between flex-wrap gap-3">
                <div>
                  <h3 className="font-bold flex items-center gap-2">
                    <Star className="w-5 h-5 text-primary fill-primary" />
                    Service Premium
                  </h3>
                  <p className="text-sm text-muted-foreground">Trajets en toute sérénité avec nos chauffeurs professionnels</p>
                </div>
                <Badge variant="default">+500 clients satisfaits</Badge>
              </div>
            </CardContent>
          </Card>

          {/* Formulaire de réservation */}
          <Card className="overflow-hidden">
            <div className="relative h-32">
              <img 
                src="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=1200&h=300&fit=crop"
                alt="VTC Premium"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent flex items-center px-5">
                <h3 className="text-white font-bold text-xl">Réservation VTC</h3>
              </div>
            </div>
            <CardContent className="p-5">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm text-muted-foreground mb-1 block">Départ</label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-3 w-4 h-4 text-primary" />
                      <Input placeholder="Adresse de départ" className="pl-9" required />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm text-muted-foreground mb-1 block">Destination</label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-3 w-4 h-4 text-primary" />
                      <Input placeholder="Adresse d'arrivée" className="pl-9" required />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm text-muted-foreground mb-1 block">Date</label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-3 w-4 h-4 text-primary" />
                      <Input type="date" className="pl-9" required />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm text-muted-foreground mb-1 block">Heure</label>
                    <div className="relative">
                      <Clock className="absolute left-3 top-3 w-4 h-4 text-primary" />
                      <Input type="time" className="pl-9" required />
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm text-muted-foreground mb-1 block">Nombre de passagers</label>
                    <Input type="number" min="1" max="7" defaultValue="1" />
                  </div>
                  <div>
                    <label className="text-sm text-muted-foreground mb-1 block">Type de véhicule</label>
                    <select className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                      <option>Berline Premium</option>
                      <option>VAN 7 places</option>
                      <option>Électrique</option>
                      <option>SUV Luxe</option>
                    </select>
                  </div>
                </div>
                <Button type="submit" variant="gold" className="w-full group">
                  {formSubmitted ? (
                    "Demande envoyée ✓"
                  ) : (
                    <>
                      <Send className="w-4 h-4 mr-2" />
                      Demander un devis gratuit
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </Button>
                <p className="text-xs text-center text-muted-foreground">
                  Réponse sous 30 minutes maximum
                </p>
              </form>
            </CardContent>
          </Card>

          {/* Avantages */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { icon: Clock, label: "Ponctualité garantie" },
              { icon: Shield, label: "Chauffeurs certifiés" },
              { icon: Wifi, label: "WiFi à bord" },
              { icon: Coffee, label: "Eau & rafraîchissements" }
            ].map((adv, i) => (
              <Card key={i} className="text-center p-3">
                <adv.icon className="w-5 h-5 text-primary mx-auto mb-1" />
                <p className="text-xs font-medium">{adv.label}</p>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Contenu Location */}
      {activeTab === "location" && (
        <div className="space-y-6">
          <div className="flex justify-between items-center flex-wrap gap-2">
            <h3 className="font-bold text-lg">Notre flotte premium</h3>
            <Badge variant="default">5 véhicules disponibles</Badge>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {vehicles.map((v) => (
              <Card key={v.name} className={`overflow-hidden group hover:shadow-xl transition-all duration-300 ${!v.available ? "opacity-60" : ""}`}>
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={v.image} 
                    alt={v.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  {!v.available && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                      <Badge variant="destructive" className="text-lg px-4 py-2">Indisponible</Badge>
                    </div>
                  )}
                  <div className="absolute top-3 right-3">
                    <Badge variant="default">{v.price}</Badge>
                  </div>
                  <div className="absolute bottom-3 left-3 flex items-center gap-2">
                    <div className="flex items-center gap-1 bg-black/50 backdrop-blur-sm px-2 py-1 rounded-full">
                      <Users className="w-3 h-3 text-primary" />
                      <span className="text-xs text-white">{v.passengers}</span>
                    </div>
                    <div className="flex items-center gap-1 bg-black/50 backdrop-blur-sm px-2 py-1 rounded-full">
                      <Luggage className="w-3 h-3 text-primary" />
                      <span className="text-xs text-white">{v.luggage}</span>
                    </div>
                    <div className="flex items-center gap-1 bg-black/50 backdrop-blur-sm px-2 py-1 rounded-full">
                      <Star className="w-3 h-3 text-primary fill-primary" />
                      <span className="text-xs text-white">{v.rating}</span>
                    </div>
                  </div>
                </div>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-bold text-lg">{v.name}</h4>
                    <v.icon className="w-5 h-5 text-primary" />
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">{v.type}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {v.features.map((feature, i) => (
                      <span key={i} className="text-xs bg-secondary px-2 py-1 rounded-full flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3 text-primary" /> {feature}
                      </span>
                    ))}
                  </div>
                  <Button 
                    variant={v.available ? "gold" : "outline"} 
                    className="w-full"
                    disabled={!v.available}
                  >
                    {v.available ? "Réserver maintenant" : "Indisponible"}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Options supplémentaires */}
          <Card className="bg-secondary/30">
            <CardContent className="p-5">
              <h4 className="font-semibold mb-3 flex items-center gap-2">
                <Battery className="w-4 h-4 text-primary" />
                Options disponibles
              </h4>
              <div className="flex flex-wrap gap-3">
                {["GPS inclus", "Siège bébé", "Chauffeur supplémentaire", "Assurance tous risques"].map((opt) => (
                  <Badge key={opt} variant="outline" className="border-primary/30">{opt}</Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Contenu Conciergerie */}
      {activeTab === "conciergerie" && (
        <div className="space-y-6">
          {/* Hero Conciergerie */}
          <Card className="overflow-hidden">
            <div className="relative h-48">
              <img 
                src="https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=1200&h=400&fit=crop"
                alt="Conciergerie Premium"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-transparent flex items-center px-6">
                <div>
                  <h3 className="text-white font-bold text-2xl flex items-center gap-2">
                    <Sparkles className="w-6 h-6 text-primary" />
                    Conciergerie Premium
                  </h3>
                  <p className="text-white/80 text-sm mt-1">L'art de recevoir, l'excellence du service</p>
                </div>
              </div>
            </div>
          </Card>

          {/* Services Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {conciergeServices.map((service, i) => {
              const Icon = service.icon;
              return (
                <Card key={i} className="hover:shadow-lg transition-all group">
                  <CardContent className="p-4 text-center">
                    <div className="w-12 h-12 rounded-full gold-gradient flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <h4 className="font-semibold mb-1">{service.name}</h4>
                    <p className="text-xs text-muted-foreground">{service.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Formulaire de demande */}
          <Card>
            <CardContent className="p-5 space-y-4">
              <h3 className="font-bold text-lg flex items-center gap-2">
                <Send className="w-5 h-5 text-primary" />
                Demande de devis personnalisé
              </h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input placeholder="Votre nom" required />
                  <Input placeholder="Votre prénom" required />
                  <Input placeholder="Email" type="email" required />
                  <Input placeholder="Téléphone" type="tel" required />
                </div>
                <select className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                  <option>Service souhaité</option>
                  <option>Transferts VIP</option>
                  <option>Réservation Hôtels</option>
                  <option>Restaurants Étoilés</option>
                  <option>Événements Privés</option>
                  <option>Service Personnalisé</option>
                </select>
                <Textarea placeholder="Décrivez votre demande en détail..." rows={4} required />
                <Button type="submit" variant="gold" className="w-full group">
                  {formSubmitted ? (
                    "Demande envoyée ✓"
                  ) : (
                    <>
                      <Send className="w-4 h-4 mr-2" />
                      Demander un devis personnalisé
                    </>
                  )}
                </Button>
                <div className="flex items-center justify-center gap-4 pt-2">
                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Phone className="w-3 h-3" /> 06 99 16 44 55
                  </span>
                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Mail className="w-3 h-3" /> conciergerie@djokprestige.com
                  </span>
                </div>
              </form>
            </CardContent>
          </Card>

          {/* Engagement */}
          <Card className="bg-gradient-to-r from-primary/5 to-transparent border-primary/20">
            <CardContent className="p-5 text-center">
              <h4 className="font-semibold mb-2">Notre engagement</h4>
              <p className="text-sm text-muted-foreground">
                Disponibilité 24h/24, 7j/7 pour répondre à toutes vos demandes
              </p>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};

export default Services;