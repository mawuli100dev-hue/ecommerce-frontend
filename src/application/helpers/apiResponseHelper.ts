type Variables = { [key: string]: string | number };

function interpolate(str: string, variables: Variables = {}) {
    return str.replace(/\$\{(\w+)\}/g, (_, v) => variables[v]?.toString() ?? '');
}

export function handleApiResponse<T>(
    response: any,
    context: string = 'service',
    variables: Variables = {}
): T {
    const status = response.status;
    const data = response.data;

    if (status === 200 || status === 201) {
        return data as T;
    }
    if (status === 204) {
        throw new Error(interpolate('Aucune donnée trouvée pour ${context}.', { ...variables, context }));
    }
    if (status === 400) {
        throw new Error(interpolate('Requête invalide pour ${context}.', { ...variables, context }));
    }
    if (status === 401) {
        throw new Error(interpolate('Non autorisé pour ${context}.', { ...variables, context }));
    }
    if (status === 403) {
        throw new Error(interpolate('Accès refusé à ${context}.', { ...variables, context }));
    }
    if (status === 404) {
        throw new Error(interpolate('${context} non trouvé(e).', { ...variables, context }));
    }
    if (status === 409) {
        throw new Error(interpolate('Conflit détecté dans ${context}.', { ...variables, context }));
    }
    if (status === 422) {
        throw new Error(interpolate('Données non valides pour ${context}.', { ...variables, context }));
    }
    if (status === 500) {
        throw new Error(interpolate('Erreur interne du serveur pour ${context}.', { ...variables, context }));
    }
    throw new Error(interpolate('Erreur inconnue dans ${context}.', { ...variables, context }));
} 