import { IHttpClient } from '../../domain/interface/services/IHttpClient';
import axios, { AxiosInstance } from 'axios';

export class AxiosHttpClient implements IHttpClient {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create();
  }

  async get<T = any>(url: string, config?: any): Promise<{ data: T }> {
    const response = await this.client.get<T>(url, config);
    return { data: response.data };
  }

  async post<T = any>(url: string, data?: any, config?: any): Promise<{ data: T }> {
    const response = await this.client.post<T>(url, data, config);
    return { data: response.data };
  }
}
