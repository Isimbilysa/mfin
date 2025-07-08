// This file can be replaced during build by using the `fileReplacements` array.
// `ng build` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

export const environment = {
  applicationName: 'Stock Management',
  production: false,
  appVersion: '1.0',
  USERDATA_KEY: 'testJeremie',
  isMockEnabled: true,
  backendApplicationService: 'StockManagementService',
  apiUrl: 'api',
  stockManagementApi: 'http://localhost:8092/api/v1',
  // domainApi: 'http://localhost:8086/api/v1',
  authServerApi: 'http://localhost:8081/api/v1',
  domainApi: 'http://192.168.3.171:8084/api/v1',
  // authServerApi: 'http://192.168.3.171:8081/api/v1'
};
