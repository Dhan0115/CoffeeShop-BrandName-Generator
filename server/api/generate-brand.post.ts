import { OpenAI } from 'openai'
import fs from 'node:fs/promises'
import path from 'node:path'

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig(event)
  const apiKey = config.openaiApiKey as string

  if (!apiKey) {
    throw createError({
      statusCode: 500,
      statusMessage: 'OpenAI API key is not configured. Set NUXT_OPENAI_API_KEY in your .env file.'
    })
  }

  const openai = new OpenAI({ apiKey })
  const { style, theme, location, audience, vibe } = await readBody(event)

  // Load SKILL.md as system context
  let skillContent = ''
  try {
    skillContent = await fs.readFile(path.resolve(process.cwd(), 'SKILL.md'), 'utf-8')
  } catch (err) {
    console.error('Failed to read SKILL.md:', err)
  }

  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o',
      response_format: { type: 'json_object' },
      messages: [
        {
          role: 'system',
          content: `You are a coffee shop branding expert. Use this skill guide as your complete framework:

${skillContent}

You MUST return a valid JSON object with EXACTLY this structure (no extra fields, no markdown):
{
  "brands": [
    {
      "name": "Brand Name",
      "tagline": "Catchy tagline max 8 words",
      "colors": ["#HEX1", "#HEX2", "#HEX3", "#HEX4"],
      "concept": "One-sentence brand description"
    }
  ],
  "recommendation": {
    "name": "Best Pick Name",
    "reason": "Brief reason why this stands out for social media, domain, and branding"
  }
}

Generate EXACTLY 5 unique brands following the naming guidelines in the skill guide.`
        },
        {
          role: 'user',
          content: `Generate 5 coffee shop brand names based on:
Style: ${style}
Theme: ${theme}
Location: ${location}
Audience: ${audience}
Vibe: ${vibe}`
        }
      ]
    })

    const raw = completion.choices[0].message.content || '{}'
    const data = JSON.parse(raw)

    if (!data.brands || !Array.isArray(data.brands)) {
      throw new Error('Invalid response structure from GPT')
    }

    return data
  } catch (err: any) {
    console.error('OpenAI API error:', err?.message || err)
    throw createError({
      statusCode: 500,
      statusMessage: `OpenAI API error: ${err?.message || 'Unknown error'}`
    })
  }
})
