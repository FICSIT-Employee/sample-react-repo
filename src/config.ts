// Intentional test vulnerability with fake credentials.
// These values are not real and do not authenticate to any service.
// The key is deliberately not a provider-shaped live token: GitHub push
// protection rejects those before they can reach the branch.
export const API_KEY = 'fake-api-key-TESTONLY-000000000000'
export const API_SECRET = 'fake-secret-do-not-use-0000'
