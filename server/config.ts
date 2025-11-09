/**
 * Configuration du serveur pour l'application SALEM
 * Permet de gérer les paramètres comme le port du serveur
 */

// Utiliser les variables d'environnement si elles sont définies,
// sinon utiliser les valeurs par défaut
export const config = {
  // Port du serveur - peut être défini par la variable d'environnement PORT
  port: process.env.PORT ? parseInt(process.env.PORT, 10) : 5000,
  
  // URL de l'API Gateway
  apiGatewayUrl: process.env.API_GATEWAY_URL || 'https://k39yt11vf6.execute-api.eu-west-1.amazonaws.com/v1/send-email',
  
  // Autres paramètres de configuration peuvent être ajoutés ici
};