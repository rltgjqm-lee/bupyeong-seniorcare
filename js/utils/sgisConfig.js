/**
 * @file sgisConfig.js
 * @description 통계청 SGIS Open API 연동 설정 모듈 (ESM)
 * 보안 원칙: API 키/시크릿은 브라우저 코드에 평문 저장하지 않고 서버 환경변수(Secrets)에서만 관리한다.
 */

export const SGIS_CONFIG = {
  SERVER_GEOCODE_ENDPOINT: '/api/v1/geocode'
};
