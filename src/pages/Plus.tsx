import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  ChevronRight, 
  Info, 
  FileText, 
  Mail, 
  BookOpen, 
  Shield, 
  Scale,
  Heart,
  Users,
  Award,
  Clock,
  Phone,
  MapPin,
  Globe,
  Twitter,
  Linkedin,
  Facebook,
  Instagram,
  FileCheck,
  Download,
  ExternalLink,
  HelpCircle,
  MessageCircle,
  Calendar,
  ChevronDown,
  ChevronUp
} from "lucide-react";

const legalLinks = [
  { icon: FileText, label: "CGV / CGU", desc: "Conditions générales de vente et d'utilisation", href: "/cgv" },
  { icon: Scale, label: "Mentions Légales", desc: "Informations légales et crédits", href: "/mentions-legales" },
  { icon: Shield, label: "RGPD", desc: "Politique de confidentialité et cookies", href: "/rgpd" },
  { icon: FileCheck, label: "Performance Qualiopi", desc: "Indicateurs de qualité et résultats", href: "/performance" },
  { icon: MessageCircle, label: "Procédure de réclamation", desc: "Formulaire de réclamation", href: "/reclamation" },
];

const infoLinks = [
  { icon: Info, label: "À Propos", desc: "Découvrez notre histoire et nos valeurs", href: "/about" },
  { icon: BookOpen, label: "Blog", desc: "Actualités, conseils et guides VTC", href: "/blog" },
  { icon: Mail, label: "Contact", desc: "Une question ? Contactez-nous", href: "/contact" },
  { icon: Heart, label: "Nous soutenir", desc: "Devenez partenaire ou ambassadeur", href: "/partenaires" },
  { icon: Users, label: "Recrutement", desc: "Rejoignez notre équipe", href: "/recrutement" },
];

const faqs = [
  {
    question: "Comment financer ma formation VTC ?",
    answer: "Nos formations sont éligibles au CPF (Compte Personnel de Formation). Vous pouvez également bénéficier d'aides Pôle Emploi ou d'un financement entreprise. Contactez-nous pour un devis personnalisé."
  },
  {
    question: "Quelles sont les conditions pour passer l'examen VTC ?",
    answer: "Vous devez être âgé d'au moins 21 ans, posséder un permis B depuis au moins 3 ans, et avoir une attestation de formation VTC. Nous vous accompagnons dans toutes les démarches."
  },
  {
    question: "Les formations sont-elles accessibles aux personnes à mobilité réduite ?",
    answer: "Oui, nos locaux sont accessibles et nous adaptons nos formations aux besoins spécifiques. Contactez-nous pour discuter de vos besoins."
  },
  {
    question: "Quel est le taux de réussite à l'examen VTC ?",
    answer: "Notre taux de réussite est de 96%, bien au-dessus de la moyenne nationale. Nous préparons intensivement nos candidats avec des mises en situation réelles."
  },
  {
    question: "Proposez-vous des formations en dehors de la France ?",
    answer: "Oui, nous proposons des formations internationales, notamment en Afrique francophone. Consultez notre section Formation Internationale pour plus d'informations."
  }
];

const certifications = [
  { name: "Qualiopi", desc: "Certification qualité", icon: Award, pdf: "/certificats/qualiopi.pdf" },
  { name: "Agrément Préfectoral", desc: "Agrément N°2024-001", icon: Shield, pdf: "/certificats/agrement.pdf" },
];

const Plus = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="pb-24 px-4 pt-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold mb-4">
          <span className="text-primary">Plus</span> d'informations
        </h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Tout ce que vous devez savoir sur DJOK PRESTIGE
        </p>
      </div>

      {/* Certifications */}
      <div className="mb-8">
        <h2 className="font-semibold text-lg mb-4 flex items-center gap-2">
          <Award className="w-5 h-5 text-primary" />
          Nos certifications
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {certifications.map((cert) => {
            const Icon = cert.icon;
            return (
              <Card key={cert.name} className="hover:shadow-lg transition-all group">
                <CardContent className="p-4 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold">{cert.name}</p>
                      <p className="text-xs text-muted-foreground">{cert.desc}</p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm" className="gap-1 border-primary text-primary">
                    <Download className="w-3 h-3" />
                    PDF
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Section Informations */}
      <div className="mb-8">
        <h2 className="font-semibold text-lg mb-4 flex items-center gap-2">
          <Info className="w-5 h-5 text-primary" />
          Informations
        </h2>
        <div className="space-y-2">
          {infoLinks.map((link) => {
            const Icon = link.icon;
            return (
              <Card key={link.label} className="cursor-pointer hover:border-primary/40 hover:shadow-md transition-all group">
                <CardContent className="p-4 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-sm">{link.label}</p>
                    <p className="text-xs text-muted-foreground">{link.desc}</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:translate-x-1 transition-transform" />
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Section Légal */}
      <div className="mb-8">
        <h2 className="font-semibold text-lg mb-4 flex items-center gap-2">
          <Shield className="w-5 h-5 text-primary" />
          Documents légaux
        </h2>
        <div className="space-y-2">
          {legalLinks.map((link) => {
            const Icon = link.icon;
            return (
              <Card key={link.label} className="cursor-pointer hover:border-primary/40 hover:shadow-md transition-all group">
                <CardContent className="p-4 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-sm">{link.label}</p>
                    <p className="text-xs text-muted-foreground">{link.desc}</p>
                  </div>
                  <ExternalLink className="w-4 h-4 text-muted-foreground" />
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Section FAQ */}
      <div className="mb-8">
        <h2 className="font-semibold text-lg mb-4 flex items-center gap-2">
          <HelpCircle className="w-5 h-5 text-primary" />
          Questions fréquentes
        </h2>
        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <Card key={index} className="overflow-hidden">
              <button
                onClick={() => toggleFaq(index)}
                className="w-full text-left"
              >
                <CardContent className="p-4 flex items-center justify-between hover:bg-secondary/30 transition-colors">
                  <span className="font-medium text-sm">{faq.question}</span>
                  {openFaq === index ? (
                    <ChevronUp className="w-4 h-4 text-primary shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-muted-foreground shrink-0" />
                  )}
                </CardContent>
              </button>
              {openFaq === index && (
                <CardContent className="px-4 pb-4 pt-0 border-t border-border">
                  <p className="text-sm text-muted-foreground mt-3">{faq.answer}</p>
                </CardContent>
              )}
            </Card>
          ))}
        </div>
      </div>

      {/* Contact Rapide */}
      <Card className="mb-8 bg-gradient-to-r from-primary/5 to-transparent border-primary/20">
        <CardContent className="p-6">
          <h3 className="font-bold text-lg mb-3 flex items-center gap-2">
            <MessageCircle className="w-5 h-5 text-primary" />
            Besoin d'aide ?
          </h3>
          <p className="text-sm text-muted-foreground mb-4">
            Notre équipe est disponible pour répondre à toutes vos questions
          </p>
          <div className="flex flex-wrap gap-3">
            <Button variant="gold" className="flex-1">
              <Mail className="w-4 h-4 mr-2" />
              Nous écrire
            </Button>
            <Button variant="outline" className="border-primary text-primary flex-1">
              <Phone className="w-4 h-4 mr-2" />
              06 99 16 44 55
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Horaires et Coordonnées */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3 mb-3">
              <Clock className="w-5 h-5 text-primary" />
              <h3 className="font-semibold">Horaires d'ouverture</h3>
            </div>
            <div className="space-y-1 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Lundi - Vendredi</span>
                <span>9h00 - 19h00</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Samedi</span>
                <span>9h00 - 17h00</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Dimanche</span>
                <span className="text-primary">Fermé</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3 mb-3">
              <MapPin className="w-5 h-5 text-primary" />
              <h3 className="font-semibold">Nos coordonnées</h3>
            </div>
            <div className="space-y-1 text-sm">
              <p className="text-muted-foreground">DJOK PRESTIGE SAS</p>
              <p>contact@djokprestige.com</p>
              <p>06 99 16 44 55</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Réseaux sociaux */}
      <Card className="mb-8">
        <CardContent className="p-5 text-center">
          <h3 className="font-semibold mb-3">Suivez-nous</h3>
          <div className="flex justify-center gap-4">
            {[
              { icon: Twitter, label: "Twitter", color: "hover:text-sky-500" },
              { icon: Linkedin, label: "LinkedIn", color: "hover:text-blue-600" },
              { icon: Facebook, label: "Facebook", color: "hover:text-blue-500" },
              { icon: Instagram, label: "Instagram", color: "hover:text-pink-500" },
            ].map((social) => {
              const Icon = social.icon;
              return (
                <button
                  key={social.label}
                  className={`w-10 h-10 rounded-full bg-secondary flex items-center justify-center transition-all ${social.color}`}
                >
                  <Icon className="w-5 h-5" />
                </button>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Footer info */}
      <div className="text-center text-xs text-muted-foreground space-y-2 pt-4 border-t border-border">
        <p>© 2026 DJOK PRESTIGE SAS - Tous droits réservés</p>
        <p>Site développé par VIBECRO SARL</p>
        <Badge variant="outline" className="border-primary/30 text-primary">
          Version 2.0 — Mars 2026
        </Badge>
      </div>
    </div>
  );
};

export default Plus;