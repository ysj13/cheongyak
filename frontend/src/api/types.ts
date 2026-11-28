/**
 * API 요청·응답 타입 모음 (GUIDE.md 6장 기준).
 * 스프린트 1: 백엔드 티켓(CY-05~08)에서 응답 필드가 확정되면 여기에 직접 추가한다.
 * CY-17 이후: openapi-typescript로 /v3/api-docs에서 자동 생성한 타입으로 교체한다.
 */

/** 공통 에러 응답 형식: { "code": "CONDITION_NOT_FOUND", "message": "..." } */
export interface ErrorResponse {
  code: string
  message: string
}
