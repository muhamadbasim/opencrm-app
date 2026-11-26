import { db, type Contact, type Message, type Product } from './db'

export interface ClaudeDraftResponse {
	draftText: string
	reasoning: string
	confidence: number
	detectedIntent: 'hot_lead' | 'inquiry' | 'support' | 'banter'
	suggestedAction?: 'send_invoice' | 'ask_address' | 'give_catalog' | 'manual_review'
}

/**
 * Generate a grounded conversational closing draft using Anthropic Claude Sonnet 5 / Haiku 4.5
 * with Prompt Caching on catalog and SOPs.
 */
export async function generateClaudeDraft(
	contact: Contact,
	conversationMessages: Message[],
	apiKey: string,
	model = 'claude-sonnet-5'
): Promise<ClaudeDraftResponse | null> {
	if (!apiKey) {
		console.warn('Claude API key not provided')
		return null
	}

	try {
		// 1. Fetch live knowledge base & active products from local IndexedDB
		const products = await db.products.where('isActive').equals(1).toArray()
		const knowledge = await db.knowledgeBase.toArray()
		const storeSettings = await db.settings.get('storeName')
		const storeName = storeSettings?.value || 'Toko Online'

		// 2. Format catalog for Prompt Caching
		const catalogText = products.map((p: Product) => 
			`- [SKU: ${p.sku}] ${p.name}: Rp${p.price.toLocaleString('id-ID')} (Stok: ${p.stock}) - ${p.description || ''}`
		).join('\n')

		const knowledgeText = knowledge.map(k => 
			`### ${k.title} (${k.category}):\n${k.content}`
		).join('\n\n')

		// 3. System prompt with explicit cache_control block for Anthropic Prompt Caching
		const systemBlocks = [
			{
				type: 'text',
				text: `Kamu adalah asisten penjualan WhatsApp profesional, ramah, dan solutif untuk "${storeName}".
Pelanggan saat ini: ${contact.name} (${contact.phone}). Tag: ${contact.tags?.join(', ') || 'Lead Baru'}. Catatan: ${contact.notes || '-'}.
Tugasmu adalah menganalisis pesan pelanggan, memeriksa stok riil dan aturan toko, lalu menyusun DRAF BALASAN yang ramah dan mendorong closing penjualan secara natural.

ATURAN STRICT (ANTI-HALUSINASI):
1. JANGAN PERNAH mengarang harga, diskon, atau stok di luar data katalog terverifikasi.
2. Gunakan gaya bahasa chat WhatsApp Indonesia yang santun, hangat, dan natural (sapa "Kak", ringkas, jangan bertele-tele).
3. Jika stok habis atau tidak ada di data, katakan jujur dan tawarkan produk alternatif yang tersedia.
4. Akhiri balasan dengan Call to Action (CTA) yang jelas dan berdaya konversi tinggi (misal: konfirmasi pesanan, tanya kecamatan untuk cek ongkir, atau kirim info rekening).
5. Output format WAJIB berupa JSON valid:
{
  "detectedIntent": "hot_lead" | "inquiry" | "support" | "banter",
  "reasoning": "penjelasan singkat alasan draf",
  "confidence": 0.0 - 1.0,
  "suggestedAction": "send_invoice" | "ask_address" | "give_catalog" | "manual_review",
  "draftText": "naskah balasan lengkap siap kirim"
}`,
				cache_control: { type: 'ephemeral' } // Anthropic Prompt Caching anchor 1
			},
			{
				type: 'text',
				text: `=== KATALOG PRODUK TERVERIFIKASI ===\n${catalogText}\n\n=== SOP & KNOWLEDGE BASE TOKO ===\n${knowledgeText}`,
				cache_control: { type: 'ephemeral' } // Anthropic Prompt Caching anchor 2 (up to 90% cost savings)
			}
		]

		// 4. Format conversation history (last 8 messages)
		const recentMessages = conversationMessages.slice(-8).map(m => ({
			role: m.sender === 'customer' ? 'user' : 'assistant',
			content: m.content
		}))

		// 5. Invoke Anthropic Claude Messages API
		const response = await fetch('https://api.anthropic.com/v1/messages', {
			method: 'POST',
			headers: {
				'x-api-key': apiKey,
				'anthropic-version': '2023-06-01',
				'anthropic-beta': 'prompt-caching-2024-07-31',
				'content-type': 'application/json',
				'dangerously-allow-browser': 'true'
			},
			body: JSON.stringify({
				model,
				max_tokens: 1024,
				temperature: 0.2,
				system: systemBlocks,
				messages: recentMessages
			})
		})

		if (!response.ok) {
			const errBody = await response.text()
			console.error('Claude API error:', response.status, errBody)
			return null
		}

		const result = await response.json()
		const textResponse = result.content?.[0]?.text || ''

		// Extract JSON from response
		const jsonMatch = textResponse.match(/\{[\s\S]*\}/)
		if (jsonMatch) {
			const parsed = JSON.parse(jsonMatch[0]) as ClaudeDraftResponse
			return parsed
		}

		return {
			draftText: textResponse,
			reasoning: 'Direct response generated',
			confidence: 0.9,
			detectedIntent: 'inquiry',
			suggestedAction: 'manual_review'
		}
	} catch (error) {
		console.error('Error generating Claude draft:', error)
		return null
	}
}
