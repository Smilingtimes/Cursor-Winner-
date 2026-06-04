/** @deprecated Use maps-data — kept for backward compatibility */
import type { Handler } from '@netlify/functions'
import { corsHeaders } from './_shared/headers'
import { fetchMapsData } from './_shared/places'

export const handler: Handler = async (event) => {
  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 204, headers: corsHeaders, body: '' }
  }

  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, headers: corsHeaders, body: JSON.stringify({ error: 'Method not allowed' }) }
  }

  try {
    const body = JSON.parse(event.body ?? '{}')
    const { places, center } = await fetchMapsData(body)
    return { statusCode: 200, headers: corsHeaders, body: JSON.stringify({ places, center }) }
  } catch (e) {
    return {
      statusCode: 500,
      headers: corsHeaders,
      body: JSON.stringify({ error: e instanceof Error ? e.message : 'Places search failed' }),
    }
  }
}
