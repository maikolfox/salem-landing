import type { Express, Request, Response } from "express";
import { createServer, type Server } from "http";
// Module de stockage n'est pas nécessaire pour ce projet
import { sendContactEmail } from "./services/email";
import * as z from "zod";

// Schéma de validation pour les données du formulaire
const contactFormSchema = z.object({
  name: z.string().min(2, { message: "Le nom doit contenir au moins 2 caractères" }),
  email: z.string().email({ message: "Veuillez entrer une adresse email valide" }),
  subject: z.string().min(1, { message: "Veuillez entrer un sujet" }),
  message: z.string().min(10, { message: "Votre message doit contenir au moins 10 caractères" }),
});

export async function registerRoutes(app: Express): Promise<Server> {
  // API route pour l'envoi d'emails depuis le formulaire de contact
  app.post("/api/contact", async (req: Request, res: Response) => {
    try {
      // Validation des données
      const validatedData = contactFormSchema.parse(req.body);
      
      // Envoi de l'email
      const success = await sendContactEmail(validatedData);
      
      if (success) {
        return res.status(200).json({ 
          success: true, 
          message: "Votre message a été envoyé avec succès" 
        });
      } else {
        return res.status(500).json({ 
          success: false, 
          message: "Une erreur est survenue lors de l'envoi de votre message" 
        });
      }
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ 
          success: false, 
          message: "Données invalides", 
          errors: error.errors 
        });
      }
      
      console.error("Erreur lors du traitement du formulaire de contact:", error);
      return res.status(500).json({ 
        success: false, 
        message: "Une erreur interne est survenue" 
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
