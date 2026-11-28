/**
 * 백엔드 API 공통 호출 함수.
 * - 401: UnauthorizedError (호출한 화면이 로그인 화면으로 이동)
 * - 그 외 실패: 공통 에러 형식 { code, message }를 ApiError로 변환 (GUIDE.md 6장)
 * - 상태 변경 요청: 쿠키 XSRF-TOKEN 값을 X-XSRF-TOKEN 헤더로 전송 (CookieCsrfTokenRepository 기본값)
 */

export interface ErrorResponse {
  code: string
  message: string
}

export class ApiError extends Error {
  readonly status: number
  readonly code: string

  constructor(status: number, body: ErrorResponse) {
    super(body.message)
    this.name = 'ApiError'
    this.status = status
    this.code = body.code
  }
}

export class UnauthorizedError extends ApiError {
  constructor() {
    super(401, { code: 'UNAUTHORIZED', message: '로그인이 필요합니다.' })
    this.name = 'UnauthorizedError'
  }
}

const CSRF_COOKIE = 'XSRF-TOKEN'
const CSRF_HEADER = 'X-XSRF-TOKEN'
const UNSAFE_METHODS = new Set(['POST', 'PUT', 'PATCH', 'DELETE'])

function readCookie(name: string): string | undefined {
  return document.cookie
    .split('; ')
    .find((row) => row.startsWith(`${name}=`))
    ?.slice(name.length + 1)
}

async function toApiError(res: Response): Promise<ApiError> {
  try {
    const body = (await res.json()) as Partial<ErrorResponse>
    if (typeof body.code === 'string' && typeof body.message === 'string') {
      return new ApiError(res.status, { code: body.code, message: body.message })
    }
  } catch {
    // JSON이 아닌 응답(프록시 오류 등)은 아래 기본 에러로 처리
  }
  return new ApiError(res.status, {
    code: 'UNKNOWN_ERROR',
    message: `요청에 실패했습니다. (HTTP ${res.status})`,
  })
}

export async function apiFetch<T>(path: string, init: RequestInit = {}): Promise<T> {
  const method = (init.method ?? 'GET').toUpperCase()
  const headers = new Headers(init.headers)
  headers.set('Accept', 'application/json')

  if (init.body !== undefined && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json')
  }
  if (UNSAFE_METHODS.has(method)) {
    const token = readCookie(CSRF_COOKIE)
    if (token) headers.set(CSRF_HEADER, decodeURIComponent(token))
  }

  const res = await fetch(path, { ...init, method, headers, credentials: 'same-origin' })

  if (res.status === 401) throw new UnauthorizedError()
  if (!res.ok) throw await toApiError(res)
  if (res.status === 204) return undefined as T

  return (await res.json()) as T
}
