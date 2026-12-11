import { ApiError } from "../api/ApiError";

export function getErrorMessage(error: unknown): string {
  if (!(error instanceof ApiError)) {
    return "Une erreur inattendue est survenue.";
  }

  switch (error.status) {
    case 0:
      return "Le serveur est injoignable. Vérifiez votre connexion.";
    case 401:
      return "Vous devez être connecté pour accéder à ce contenu.";
    case 404:
      return "Cette conversation est introuvable.";
    case 409:
      return "Cette adresse e-mail est déjà utilisée.";
    case 422:
      return "Les informations saisies ne sont pas valides.";
    case 429:
      return "Trop de requêtes. Patientez un instant.";
    default:
      return "Le serveur a rencontré un problème.";
  }
}