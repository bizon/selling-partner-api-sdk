import {type ClientConfiguration, createAxiosInstance, type RateLimit} from '@sp-api-sdk/common'

import {Configuration, OrdersApi} from './api-model/index.js'

export const clientRateLimits: RateLimit[] = [
  {
    method: 'get',
    urlRegex: /^\/orders\/2026\u{2D}01\u{2D}01\/orders$/v,
    rate: 0.0056,
    burst: 20,
  },
  {
    method: 'get',
    urlRegex: /^\/orders\/2026\u{2D}01\u{2D}01\/orders\/[^\/]*$/v,
    rate: 0.5,
    burst: 30,
  },
  {
    method: 'put',
    urlRegex: /^\/orders\/2026\u{2D}01\u{2D}01\/orders\/[^\/]*\/cancellation$/v,
    rate: 1,
    burst: 5,
  },
]

export class OrdersApiClient extends OrdersApi {
  constructor(configuration: ClientConfiguration) {
    const {axios, endpoint} = createAxiosInstance(configuration, clientRateLimits)

    super(new Configuration(), endpoint, axios)
  }
}
