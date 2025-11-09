import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Textarea } from "../../components/ui/textarea";
import { Mail, Phone, MapPin, Send, Loader2 } from "lucide-react";
import { useState, FormEvent, useRef } from "react";
import { useToast } from "../../hooks/use-toast";
import { getApiGatewayUrl } from "../../lib/apiConfig";

export default function ContactSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const { toast } = useToast();
  
  // Fonction pour envoyer le message
  const sendMessage = async (formData: {
    name: string;
    email: string;
    subject: string;
    message: string;
  }) => {
    try {
      // Obtenir l'URL de l'API Gateway depuis la configuration
      const apiGatewayUrl = getApiGatewayUrl();
      console.log("Envoi du formulaire à l'API...");
      console.log("URL API Gateway:", apiGatewayUrl);
      
      // En mode de déploiement S3, nous avons deux options:
      // 1. Soit utiliser l'API locale si on est en mode dev
      // 2. Soit utiliser directement l'API Gateway si on est en mode S3 déployé
      
      // Vérifier si nous sommes en environnement de production S3 (pas d'API locale)
      const isS3Deployment = window.location.hostname !== 'localhost' && 
                            !window.location.hostname.includes('.replit.app');
      
      let endpoint = isS3Deployment ? apiGatewayUrl : "/api/contact";
      
      console.log(`Utilisation de l'endpoint: ${endpoint}`);
      
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Erreur lors de l'envoi du message");
      }
      
      const data = await response.json();
      console.log("Réponse API:", data);
      return data;
    } catch (error) {
      console.error("Erreur d'envoi:", error);
      throw error;
    }
  };

  return (
    <section id="contact" ref={ref} className="py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold mb-6 text-[#B783A9] max-w-3xl mx-auto"
          >
            Contact
          </motion.h2>
        </div>
        
        <div className="grid md:grid-cols-5 gap-10">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="md:col-span-2 space-y-8"
          >
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Informations de contact</h3>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="mr-4 mt-1">
                    <div className="w-10 h-10 bg-[#B783A9]/10 rounded-full flex items-center justify-center">
                      <Mail className="h-5 w-5 text-[#B783A9]" />
                    </div>
                  </div>
                  <div>
                    <h4 className="text-lg font-medium text-gray-900">Email</h4>
                    <p className="text-gray-600">contact@business-salem.com</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="mr-4 mt-1">
                    <div className="w-10 h-10 bg-[#B783A9]/10 rounded-full flex items-center justify-center">
                      <Phone className="h-5 w-5 text-[#B783A9]" />
                    </div>
                  </div>
                  <div>
                    <h4 className="text-lg font-medium text-gray-900">Téléphone</h4>
                    <p className="text-gray-600">+225 01 02 44 99 33</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="mr-4 mt-1">
                    <div className="w-10 h-10 bg-[#B783A9]/10 rounded-full flex items-center justify-center">
                      <MapPin className="h-5 w-5 text-[#B783A9]" />
                    </div>
                  </div>
                  <div>
                    <h4 className="text-lg font-medium text-gray-900">Adresse</h4>
                    <p className="text-gray-600">
                      Abidjan, Côte d'Ivoire<br />
                      Cocody, Rue de la CANNEBIERE
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="md:col-span-3"
          >
            <div className="bg-white rounded-xl shadow-md p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Envoyez-nous un message</h3>
              
              <form 
                ref={formRef}
                className="space-y-6" 
                onSubmit={async (e: FormEvent<HTMLFormElement>) => {
                  e.preventDefault();
                  
                  // Vérification anti-robot (honeypot)
                  if (honeypot) {
                    return; // Si le champ honeypot est rempli, c'est probablement un robot
                  }
                  
                  const form = e.currentTarget;
                  const formElements = form.elements as HTMLFormControlsCollection;
                  
                  const nameInput = formElements.namedItem('name') as HTMLInputElement;
                  const emailInput = formElements.namedItem('email') as HTMLInputElement;
                  const subjectInput = formElements.namedItem('subject') as HTMLInputElement;
                  const messageInput = formElements.namedItem('message') as HTMLInputElement;
                  
                  // Validation de base des champs
                  if (!nameInput.value || !emailInput.value || !subjectInput.value || !messageInput.value) {
                    toast({
                      title: "Erreur de formulaire",
                      description: "Veuillez remplir tous les champs du formulaire.",
                      variant: "destructive"
                    });
                    return;
                  }
                  
                  // Validation du nombre minimum et maximum de caractères pour le message
                  const MIN_MESSAGE_LENGTH = 10;
                  const MAX_MESSAGE_LENGTH = 500;
                  
                  if (messageInput.value.length < MIN_MESSAGE_LENGTH) {
                    toast({
                      title: "Message trop court",
                      description: `Votre message doit contenir au moins ${MIN_MESSAGE_LENGTH} caractères.`,
                      variant: "destructive"
                    });
                    return;
                  }
                  
                  if (messageInput.value.length > MAX_MESSAGE_LENGTH) {
                    toast({
                      title: "Message trop long",
                      description: `Votre message ne doit pas dépasser ${MAX_MESSAGE_LENGTH} caractères.`,
                      variant: "destructive"
                    });
                    return;
                  }
                  
                  // Validation de l'email
                  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                  if (!emailRegex.test(emailInput.value)) {
                    toast({
                      title: "Erreur de formulaire",
                      description: "Veuillez entrer une adresse email valide.",
                      variant: "destructive"
                    });
                    return;
                  }
                  
                  // Envoi du formulaire
                  try {
                    setIsSubmitting(true);
                    
                    const formData = {
                      name: nameInput.value,
                      email: emailInput.value,
                      subject: subjectInput.value,
                      message: messageInput.value
                    };
                    
                    await sendMessage(formData);
                    
                    // Réinitialiser le formulaire après envoi réussi
                    form.reset();
                    
                    toast({
                      title: "Message envoyé !",
                      description: "Merci pour votre message. Nous vous contacterons bientôt.",
                    });
                  } catch (error) {
                    console.error("Erreur d'envoi:", error);
                    
                    let errorMessage = "Une erreur est survenue lors de l'envoi du message. Veuillez réessayer.";
                    if (error instanceof Error) {
                      errorMessage += ` (${error.message})`;
                    }
                    
                    toast({
                      title: "Erreur",
                      description: errorMessage,
                      variant: "destructive"
                    });
                  } finally {
                    setIsSubmitting(false);
                  }
                }}
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-medium text-gray-700">
                      Nom complet
                    </label>
                    <Input
                      id="name"
                      name="name"
                      placeholder="Votre nom"
                      className="w-full rounded-lg"
                      required
                      disabled={isSubmitting}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium text-gray-700">
                      Email
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="votre@email.com"
                      className="w-full rounded-lg"
                      required
                      disabled={isSubmitting}
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="subject" className="text-sm font-medium text-gray-700">
                    Sujet
                  </label>
                  <Input
                    id="subject"
                    name="subject"
                    placeholder="Comment pouvons-nous vous aider ?"
                    className="w-full rounded-lg"
                    required
                    disabled={isSubmitting}
                  />
                </div>
                
                {/* Champ honeypot pour la protection anti-robot - invisible pour l'utilisateur */}
                <div className="hidden">
                  <label htmlFor="website">Website (ne pas remplir)</label>
                  <Input
                    id="website"
                    name="website"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <label htmlFor="message" className="text-sm font-medium text-gray-700">
                      Message
                    </label>
                    <span className="text-xs text-gray-500">
                      (10 à 500 caractères)
                    </span>
                  </div>
                  <Textarea
                    id="message"
                    name="message"
                    placeholder="Votre message..."
                    className="w-full rounded-lg min-h-[150px]"
                    required
                    maxLength={500}
                    minLength={10}
                    disabled={isSubmitting}
                  />
                </div>
                
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#B783A9] hover:bg-[#9e6c90] text-white py-3 rounded-lg font-medium"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Envoi en cours...
                    </>
                  ) : (
                    <>
                      Envoyer le message <Send className="ml-2 h-5 w-5" />
                    </>
                  )}
                </Button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}