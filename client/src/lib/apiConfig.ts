/**
 * Configuration API pour le site SALEM
 * Ce fichier permet de gérer les URL d'API dans différents environnements
 */

// Récupérer l'URL de l'API Gateway depuis la config d'environnement (pour le déploiement S3)
// ou utiliser une URL par défaut en développement
export const getApiGatewayUrl = (): string => {
  if (typeof window !== 'undefined' && window.env && window.env.API_GATEWAY_URL) {
    return window.env.API_GATEWAY_URL;
  }
  // URL par défaut utilisée en développement
  return 'https://k39yt11vf6.execute-api.eu-west-1.amazonaws.com/v1/send-email';
};

// Déclarer le type pour la variable d'environnement globale
declare global {
  interface Window {
    env?: {
      API_GATEWAY_URL?: string;
    };
  }
}