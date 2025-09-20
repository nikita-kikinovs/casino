import type { AuthTokens, ApiError } from './types'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? '/api/v1'

type RequestOptions = RequestInit & {
  auth?: boolean
  tokens?: AuthTokens | null
  csrfToken?: string | null
}

async function parseResponse<T>(response: Response): Promise<T> {
  const contentType = response.headers.get('content-type')
  const isJson = contentType?.includes('application/json')
  const payload = isJson ? await response.json() : await response.text()

  if (!response.ok) {
    const error: ApiError = isJson ? payload : { status: `${response.status}`, message: String(payload) }
    throw error
  }

  return payload as T
}

export async function apiRequest<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const { auth = true, tokens, csrfToken, headers, ...rest } = options
  const url = path.startsWith('http') ? path : `${API_BASE_URL}${path}`

  const mergedHeaders = new Headers({ 'Content-Type': 'application/json', ...Object.fromEntries(new Headers(headers ?? {})) })

  if (auth && tokens?.access) {
    mergedHeaders.set('Authorization', `Bearer ${tokens.access}`)
  }

  if (auth && csrfToken) {
    mergedHeaders.set('X-CSRF-Token', csrfToken)
  }

  const response = await fetch(url, {
    ...rest,
    headers: mergedHeaders
  })

  return parseResponse<T>(response)
}

export const apiClient = {
  get: <T>(path: string, options: Omit<RequestOptions, 'method'> = {}) =>
    apiRequest<T>(path, { ...options, method: 'GET' }),
  post: <T>(path: string, body?: unknown, options: Omit<RequestOptions, 'method' | 'body'> = {}) =>
    apiRequest<T>(path, {
      ...options,
      method: 'POST',
      body: body ? JSON.stringify(body) : undefined
    }),
  patch: <T>(path: string, body?: unknown, options: Omit<RequestOptions, 'method' | 'body'> = {}) =>
    apiRequest<T>(path, {
      ...options,
      method: 'PATCH',
      body: body ? JSON.stringify(body) : undefined
    }),
  delete: <T>(path: string, options: Omit<RequestOptions, 'method'> = {}) =>
    apiRequest<T>(path, { ...options, method: 'DELETE' })
}
