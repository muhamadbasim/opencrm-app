import Dexie, { type Table } from 'dexie'

export interface Contact {
	id: string
	name: string
	phone: string
	email?: string
	avatarUrl?: string
	status: 'lead' | 'prospect' | 'customer' | 'archived'
	pipelineStageId: string
	tags: string[]
	notes?: string
	lastMessageAt?: string
	lastMessagePreview?: string
	unreadCount: number
	createdAt: string
	updatedAt: string
}

export interface Conversation {
	id: string
	contactId: string
	channel: 'whatsapp' | 'instagram' | 'manual'
	status: 'open' | 'pending' | 'closed'
	assignedTo?: string
	unreadCount: number
	createdAt: string
	updatedAt: string
}

export interface Message {
	id: string
	conversationId: string
	contactId: string
	sender: 'customer' | 'agent' | 'ai'
	content: string
	type: 'text' | 'image' | 'document' | 'audio' | 'order'
	status: 'pending' | 'sent' | 'delivered' | 'read' | 'failed'
	aiDraft?: boolean
	aiConfidence?: number
	aiReasoning?: string
	createdAt: string
}

export interface PipelineStage {
	id: string
	name: string
	order: number
	color: string
	description?: string
}

export interface Product {
	id: string
	name: string
	sku: string
	price: number
	costPrice?: number
	stock: number
	category: string
	description?: string
	imageUrl?: string
	isActive: boolean
	createdAt: string
	updatedAt: string
}

export interface OrderItem {
	productId: string
	name: string
	sku?: string
	price: number
	qty: number
	subtotal: number
}

export interface Order {
	id: string
	orderNumber: string
	contactId: string
	items: OrderItem[]
	totalAmount: number
	paymentStatus: 'pending' | 'paid' | 'cancelled'
	fulfillmentStatus: 'unfulfilled' | 'shipped' | 'delivered'
	paymentMethod?: string
	notes?: string
	createdAt: string
	updatedAt: string
}

export interface QuickTemplate {
	id: string
	shortcut: string // e.g. /rekening, /ongkir
	title: string
	content: string
	category: string
	createdAt: string
}

export interface KnowledgeItem {
	id: string
	title: string
	category: string
	content: string
	keywords?: string[]
	createdAt: string
	updatedAt: string
}

export interface SettingItem {
	key: string
	value: any
	updatedAt: string
}

export class FreeClosingDatabase extends Dexie {
	contacts!: Table<Contact, string>
	conversations!: Table<Conversation, string>
	messages!: Table<Message, string>
	pipelineStages!: Table<PipelineStage, string>
	products!: Table<Product, string>
	orders!: Table<Order, string>
	templates!: Table<QuickTemplate, string>
	knowledgeBase!: Table<KnowledgeItem, string>
	settings!: Table<SettingItem, string>

	constructor() {
		super('FreeClosingDB')
		this.version(1).stores({
			contacts: 'id, phone, status, pipelineStageId, lastMessageAt, createdAt',
			conversations: 'id, contactId, channel, status, updatedAt',
			messages: 'id, conversationId, contactId, sender, status, createdAt',
			pipelineStages: 'id, order',
			products: 'id, sku, category, isActive, name',
			orders: 'id, orderNumber, contactId, paymentStatus, fulfillmentStatus, createdAt',
			templates: 'id, shortcut, category',
			knowledgeBase: 'id, category, title',
			settings: 'key',
		})
	}
}

export const db = new FreeClosingDatabase()

// Default Seed Data
export async function seedInitialDataIfEmpty() {
	const count = await db.pipelineStages.count()
	if (count > 0) return

	const now = new Date().toISOString()

	// 1. Pipeline Stages
	await db.pipelineStages.bulkAdd([
		{ id: 'stage-1', name: 'Lead Baru', order: 1, color: '#3b82f6', description: 'Kontak baru masuk dari WhatsApp' },
		{ id: 'stage-2', name: 'Follow-Up', order: 2, color: '#f59e0b', description: 'Sedang tanya-tanya produk / konsultasi' },
		{ id: 'stage-3', name: 'Penawaran / Invoice', order: 3, color: '#8b5cf6', description: 'Sudah dikirimi totalan & rekening' },
		{ id: 'stage-4', name: 'Closing Won (Lunas)', order: 4, color: '#10b981', description: 'Pembayaran sudah terverifikasi' },
		{ id: 'stage-5', name: 'Closing Lost', order: 5, color: '#ef4444', description: 'Batal beli / tidak merespon' },
	])

	// 2. Quick Templates
	await db.templates.bulkAdd([
		{
			id: 'tpl-1',
			shortcut: '/rekening',
			title: 'Info Rekening Bank & QRIS',
			content: 'Halo Kak, untuk pembayaran bisa ditransfer ke:\n\nBCA: 1234-5678-90\na/n FreeClosing Store\n\nAtau scan QRIS di link ini. Mohon kirimkan bukti transfer jika sudah ya Kak 🙏',
			category: 'Pembayaran',
			createdAt: now,
		},
		{
			id: 'tpl-2',
			shortcut: '/ongkir',
			title: 'Format Cek Ongkir',
			content: 'Bisa minta tolong infokan alamat lengkapnya Kak?\n- Kecamatan:\n- Kota/Kabupaten:\n- Kode Pos:\n\nBiar kami hitungkan estimasi ongkir hematnya ya Kak.',
			category: 'Pengiriman',
			createdAt: now,
		},
		{
			id: 'tpl-3',
			shortcut: '/resi',
			title: 'Kirim Nomor Resi',
			content: 'Pesanan Kakak sudah dikirim hari ini ya!\n\nKurir: J&T Express\nNo Resi: {{resi}}\n\nBisa dilacak secara berkala di aplikasi J&T. Terima kasih sudah belanja di toko kami Kak!',
			category: 'Pengiriman',
			createdAt: now,
		},
	])

	// 3. Sample Products
	await db.products.bulkAdd([
		{
			id: 'prod-1',
			name: 'Paket Hemat Kopi Arabika 250g',
			sku: 'KOP-ARA-250',
			price: 65000,
			costPrice: 42000,
			stock: 45,
			category: 'Kopi',
			description: 'Biji kopi arabika single origin roasted medium',
			isActive: true,
			createdAt: now,
			updatedAt: now,
		},
		{
			id: 'prod-2',
			name: 'Kopi Robusta Tubruk Premium 500g',
			sku: 'KOP-ROB-500',
			price: 55000,
			costPrice: 32000,
			stock: 60,
			category: 'Kopi',
			description: 'Robusta murni aroma mantap cocok untuk es kopi susu',
			isActive: true,
			createdAt: now,
			updatedAt: now,
		},
	])

	// 4. Sample Contact & Conversation
	const sampleContactId = 'c-001'
	await db.contacts.add({
		id: sampleContactId,
		name: 'Budi Santoso',
		phone: '081234567890',
		email: 'budi.santoso@example.com',
		status: 'prospect',
		pipelineStageId: 'stage-2',
		tags: ['Hot Lead', 'Repeat Buyer'],
		notes: 'Tertarik beli 2 paket kopi arabika, minta diskon ongkir.',
		lastMessageAt: now,
		lastMessagePreview: 'Kak, kopi arabikanya masih ready 2 bungkus?',
		unreadCount: 1,
		createdAt: now,
		updatedAt: now,
	})

	const sampleConvId = 'conv-001'
	await db.conversations.add({
		id: sampleConvId,
		contactId: sampleContactId,
		channel: 'whatsapp',
		status: 'open',
		unreadCount: 1,
		createdAt: now,
		updatedAt: now,
	})

	await db.messages.bulkAdd([
		{
			id: 'msg-1',
			conversationId: sampleConvId,
			contactId: sampleContactId,
			sender: 'customer',
			content: 'Halo kak, mau tanya kopi arabikanya ready?',
			type: 'text',
			status: 'read',
			createdAt: new Date(Date.now() - 3600000).toISOString(),
		},
		{
			id: 'msg-2',
			conversationId: sampleConvId,
			contactId: sampleContactId,
			sender: 'agent',
			content: 'Halo Kak Budi, ready Kak! Mau yang kemasan 250g atau 500g?',
			type: 'text',
			status: 'delivered',
			createdAt: new Date(Date.now() - 3500000).toISOString(),
		},
		{
			id: 'msg-3',
			conversationId: sampleConvId,
			contactId: sampleContactId,
			sender: 'customer',
			content: 'Kak, kopi arabikanya masih ready 2 bungkus?',
			type: 'text',
			status: 'delivered',
			createdAt: now,
		},
		{
			id: 'msg-4',
			conversationId: sampleConvId,
			contactId: sampleContactId,
			sender: 'ai',
			content: 'Halo Kak Budi! Masih ready banget Kak untuk Kopi Arabika 250g. Untuk 2 bungkus totalnya Rp130.000. Mau dikirim ke alamat mana Kak biar kami bantu cek ongkirnya sekarang?',
			type: 'text',
			status: 'pending',
			aiDraft: true,
			aiConfidence: 0.96,
			aiReasoning: 'Customer menanyakan ketersediaan stok 2 bungkus Arabika. Stok di sistem 45 unit (aman). Draf disiapkan dengan total harga akurat dan call-to-action cek ongkir.',
			createdAt: now,
		},
	])

	// 5. Default Settings
	await db.settings.bulkAdd([
		{ key: 'storeName', value: 'Toko Kopi Sejahtera', updatedAt: now },
		{ key: 'aiProvider', value: 'anthropic-claude', updatedAt: now },
		{ key: 'aiModel', value: 'claude-sonnet-5', updatedAt: now },
		{ key: 'promptCaching', value: true, updatedAt: now },
		{ key: 'humanApprovalRequired', value: true, updatedAt: now },
	])
}

// Backup & Restore utilities
export async function exportDatabaseToJson(): Promise<string> {
	const dump = {
		version: 1,
		exportedAt: new Date().toISOString(),
		contacts: await db.contacts.toArray(),
		conversations: await db.conversations.toArray(),
		messages: await db.messages.toArray(),
		pipelineStages: await db.pipelineStages.toArray(),
		products: await db.products.toArray(),
		orders: await db.orders.toArray(),
		templates: await db.templates.toArray(),
		knowledgeBase: await db.knowledgeBase.toArray(),
		settings: await db.settings.toArray(),
	}
	return JSON.stringify(dump, null, 2)
}

export async function importDatabaseFromJson(jsonContent: string): Promise<boolean> {
	try {
		const data = JSON.parse(jsonContent)
		if (!data.version) throw new Error('Invalid FreeClosing backup format')

		await db.transaction('rw', [
			db.contacts,
			db.conversations,
			db.messages,
			db.pipelineStages,
			db.products,
			db.orders,
			db.templates,
			db.knowledgeBase,
			db.settings,
		], async () => {
			if (data.contacts) { await db.contacts.clear(); await db.contacts.bulkAdd(data.contacts) }
			if (data.conversations) { await db.conversations.clear(); await db.conversations.bulkAdd(data.conversations) }
			if (data.messages) { await db.messages.clear(); await db.messages.bulkAdd(data.messages) }
			if (data.pipelineStages) { await db.pipelineStages.clear(); await db.pipelineStages.bulkAdd(data.pipelineStages) }
			if (data.products) { await db.products.clear(); await db.products.bulkAdd(data.products) }
			if (data.orders) { await db.orders.clear(); await db.orders.bulkAdd(data.orders) }
			if (data.templates) { await db.templates.clear(); await db.templates.bulkAdd(data.templates) }
			if (data.knowledgeBase) { await db.knowledgeBase.clear(); await db.knowledgeBase.bulkAdd(data.knowledgeBase) }
			if (data.settings) { await db.settings.clear(); await db.settings.bulkAdd(data.settings) }
		})
		return true
	} catch (err) {
		console.error('Import failed:', err)
		return false
	}
}
