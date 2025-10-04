/* eslint-disable @typescript-eslint/no-explicit-any */
import axios from "axios";
import type { AxiosRequestConfig, AxiosResponse } from "axios"; 

class ApiRequestBuilder {
  private baseURL: string;
  private defaultHeaders: Record<string, string>;

  constructor(baseURL: string, defaultHeaders: Record<string, string> = {}) {
    this.baseURL = baseURL;
    this.defaultHeaders = defaultHeaders;
  }

  /**
   * Make a GET request
   */
  async get<T>(endpoint: string, params?: Record<string, any>, headers?: Record<string, string>): Promise<AxiosResponse<T>> {
    const config: AxiosRequestConfig = {
      baseURL: this.baseURL,
      url: endpoint,
      method: "GET",
      headers: { ...this.defaultHeaders, ...headers },
      params,
    };
    return axios.request<T>(config);
  }

  /**
   * Make a POST request
   */
  async post<T>(endpoint: string, data?: any, headers?: Record<string, string>): Promise<AxiosResponse<T>> {
    const config: AxiosRequestConfig = {
      baseURL: this.baseURL,
      url: endpoint,
      method: "POST",
      headers: { ...this.defaultHeaders, ...headers },
      data,
    };
    return axios.request<T>(config);
  }
}

export default ApiRequestBuilder;
