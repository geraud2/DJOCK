import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { GraduationCap, Car, Sparkles, Star, ChevronRight, ShieldCheck } from "lucide-react";
import { useNavigate } from "react-router-dom";
import logo from "@/assets/logo.webp";
import heroImg from "@/assets/hero-vtc.jpg";
import formationImg from "@/assets/formation-bg.jpg";
import conciergerieImg from "@/assets/conciergerie.jpg";
import testimonials from "@/data/testimonials.json";

const services = [
  { icon: GraduationCap, title: "Formations", desc: "VTC, Mobilité, E-learning", path: "/formations", img: formationImg },
  { icon: Car, title: "Transport", desc: "VTC premium & location", path: "/services", img: heroImg },
  { icon: Sparkles, title: "Conciergerie", desc: "Événements & services", path: "/services", img: conciergerieImg },
];

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="pb-20">
      {/* Hero with background image */}
      <section className="relative min-h-[75vh] flex flex-col items-center justify-center text-center px-6 overflow-hidden">
        <img src={heroImg} alt="" className="absolute inset-0 w-full h-full object-cover" width={1920} height={1080} />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/70 to-background" />
        <div className="relative z-10 max-w-xl mx-auto">
          <img
            src={logo}
            alt="DJOK PRESTIGE"
            className="w-40 mx-auto mb-6 animate-fade-in rounded-3xl border-2 border-primary/40 shadow-lg shadow-primary/20 p-2 bg-background/60 backdrop-blur-sm"
          />
          <p className="text-muted-foreground text-lg mb-2 animate-slide-up">VTC • Formations • Entrepreneuriat</p>
          <h1 className="text-3xl md:text-5xl font-bold mb-4 animate-slide-up drop-shadow-lg">
            Votre partenaire <span className="gold-text">d'excellence</span>
          </h1>
          <p className="text-muted-foreground mb-8 animate-slide-up text-base">
            Transport premium, formations certifiées Qualiopi et services de conciergerie haut de gamme.
          </p>
          <div className="flex gap-3 justify-center animate-slide-up">
            <Button variant="gold" size="lg" className="rounded-full px-8" onClick={() => navigate("/formations")}>
              Découvrir
            </Button>
            <Button variant="gold-outline" size="lg" className="rounded-full px-8" onClick={() => navigate("/services")}>
              Demander infos
            </Button>
          </div>
        </div>
      </section>

      {/* Services rapides avec images */}
      <section className="px-4 py-14">
        <h2 className="text-xl font-bold text-center mb-10">
          Nos <span className="text-primary">Services</span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 max-w-4xl mx-auto">
          {services.map((s) => (
            <Card
              key={s.title}
              className="cursor-pointer hover:border-primary/50 transition-all group overflow-hidden rounded-2xl"
              onClick={() => navigate(s.path)}
            >
              <div className="relative h-40 overflow-hidden">
                <img
                  src={s.img}
                  alt={s.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                  width={1280}
                  height={720}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />
                <div className="absolute bottom-3 left-4 w-10 h-10 rounded-full gold-gradient flex items-center justify-center">
                  <s.icon className="w-5 h-5 text-primary-foreground" />
                </div>
              </div>
              <CardContent className="p-5">
                <h3 className="font-semibold mb-1">{s.title}</h3>
                <p className="text-sm text-muted-foreground">{s.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Certifications */}
      <section className="px-4 py-10 text-center">
        <h2 className="text-xl font-bold mb-8">
          <span className="text-primary">Certifications</span> & Agréments
        </h2>
        <div className="flex justify-center gap-10">
          <div className="flex flex-col items-center gap-3">
            <div className="w-18 h-18 rounded-2xl border-2 border-primary/50 flex items-center justify-center bg-card p-4 shadow-lg shadow-primary/10">
              <ShieldCheck className="w-9 h-9 text-primary" />
            </div>
            <span className="text-xs text-muted-foreground font-medium">Qualiopi</span>
          </div>
          <div className="flex flex-col items-center gap-3">
            <div className="w-18 h-18 rounded-2xl border-2 border-primary/50 flex items-center justify-center bg-card p-4 shadow-lg shadow-primary/10">
              <ShieldCheck className="w-9 h-9 text-primary" />
            </div>
            <span className="text-xs text-muted-foreground font-medium">Agrément Préfectoral</span>
          </div>
        </div>
      </section>

      {/* Image showcase */}
      <section className="px-4 py-6">
        <div className="max-w-4xl mx-auto rounded-2xl overflow-hidden shadow-xl shadow-primary/10">
          <img
            src={conciergerieImg}
            alt="Services de conciergerie haut de gamme"
            className="w-full h-48 sm:h-64 object-cover"
            loading="lazy"
            width={1280}
            height={720}
          />
        </div>
      </section>

      {/* Témoignages */}
      <section className="px-4 py-10">
        <h2 className="text-xl font-bold text-center mb-2">
          Avis <span className="text-primary">Google</span>
        </h2>
        <p className="text-center text-muted-foreground text-sm mb-6">5/5 — 15 avis</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
          {testimonials.map((t, i) => (
            <Card key={i} className="rounded-2xl">
              <CardContent className="p-5">
                <div className="flex gap-0.5 mb-2">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground mb-3">"{t.text}"</p>
                <p className="text-sm font-semibold">{t.name}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="px-4 py-10 text-center">
        <Card className="max-w-md mx-auto border-primary/30 rounded-2xl overflow-hidden">
          <div className="relative h-32">
            <img src={formationImg} alt="" className="w-full h-full object-cover" loading="lazy" width={1280} height={720} />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-card" />
          </div>
          <CardContent className="p-6 -mt-6 relative">
            <h2 className="text-lg font-bold mb-2">Restez informé</h2>
            <p className="text-sm text-muted-foreground mb-4">Recevez nos offres et actualités</p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Votre email"
                className="flex-1 px-4 py-2 rounded-full bg-secondary border border-border text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <Button variant="gold" size="default" className="rounded-full">
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
};

export default Index;
