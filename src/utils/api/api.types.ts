import { Omit } from 'typings/utils';

export type RequestMethods = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export interface ApiInit extends Omit<RequestInit, 'method' | 'headers'> {
  method?: RequestMethods;
  headers?: Headers | Record<string, string>;
  body?: any;
}

export interface ApiResult<DataType = any> {
  response: Response;
  data: DataType;
}

export interface ApiError {
  response: Response;
  error: any;
}
