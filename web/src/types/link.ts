export interface Link {
  id: string
  originalUrl: string
  shortUrl: string
  accessCount: number
  createdAt: string
}

export interface CreateLinkInput {
  originalUrl: string
  shortUrl: string
}

export interface ExportLinksResponse {
  fileUrl: string
  fileName: string
  recordCount: number
  generatedAt: string
}
