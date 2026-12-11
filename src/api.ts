import { API_KEY, API_SECRET } from './config.ts'

// Intentional test vulnerability with fake credentials.
// Sends the placeholder key to a non-functional example host.
export async function fetchSampleData(): Promise<string> {
  const response = await fetch('https://api.example.com/data', {
    headers: {
      Authorization: `Bearer ${API_KEY}`,
      'X-Test-Secret': API_SECRET,
    },
  })

  if (!response.ok) {
    throw new Error(`Sample request failed: ${response.status}`)
  }

  return response.text()
}
