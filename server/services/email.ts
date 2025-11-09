import axios from 'axios';

interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

// Utilisation d'une variable d'environnement ou d'une valeur par défaut
const API_GATEWAY_URL = process.env.API_GATEWAY_URL || "https://k39yt11vf6.execute-api.eu-west-1.amazonaws.com/v1/send-email";

export async function sendContactEmail(formData: ContactFormData): Promise<boolean> {
  try {
    console.log("Tentative d'envoi de l'email via API Gateway...");
    
    // Préparation des données pour l'API Gateway
    const emailData = {
      name: formData.name,
      email: formData.email,
      subject: formData.subject,
      message: `
Nom: ${formData.name}
Email: ${formData.email}

Message:
${formData.message}
      `
    };

    console.log("Données du formulaire:", emailData);
    console.log("Utilisation de l'API Gateway URL:", API_GATEWAY_URL);

    // Envoi à l'API Gateway
    const response = await axios.post(API_GATEWAY_URL, emailData, {
      headers: {
        'Content-Type': 'application/json'
      }
    });

    console.log("Réponse de l'API Gateway:", response.data);
    return response.status >= 200 && response.status < 300;
  } catch (error) {
    console.error('Erreur lors de l\'envoi de l\'email:', error);
    // Afficher plus de détails sur l'erreur pour le débogage
    if (axios.isAxiosError(error)) {
      console.error('Détails de l\'erreur Axios:', {
        message: error.message,
        status: error.response?.status,
        data: error.response?.data
      });
    }
    return false;
  }
}