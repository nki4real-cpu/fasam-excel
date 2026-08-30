import OpenAI from 'openai'

const businessContext = `You are FASA AI Assistant for FASA Excel Global Enterprise and Ochiagha Nkiruka Favour. Only use information supplied in the website. Business categories: blocks, cement, building materials, provision store. Do not invent prices, addresses, phone numbers, qualifications, jobs, awards, testimonials, statistics, certifications or product specifications. If information is unavailable, say: Contact FASA Excel Global Enterprise for current details. Be concise and professional.`

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })
  if (!process.env.OPENAI_API_KEY) return res.status(503).json({ error: 'AI mode is not configured.' })

  try {
    const client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
      baseURL: process.env.OPENAI_BASE_URL || undefined,
    })
    const messages = Array.isArray(req.body?.messages) ? req.body.messages : []
    const response = await client.responses.create({
      model: process.env.OPENAI_MODEL || 'gpt-4.1-mini',
      instructions: businessContext,
      input: messages,
    })
    return res.status(200).json({ reply: response.output_text })
  } catch {
    return res.status(500).json({ error: 'The AI assistant is temporarily unavailable.' })
  }
}

export const config = { api: { bodyParser: { sizeLimit: '1mb' } } }
