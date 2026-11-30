export declare const VERSION: string;
export declare const BASE_URL: string;
export declare const MCP_URLS: { public: string; docs: string; booking: string };

export declare class SaxsocError extends Error {
  status?: number;
  code?: string;
  data?: unknown;
}

export interface ClientOptions {
  /** Defaults to https://marjanmarkelj.de/wp-json/saxsoc/v1 */
  baseUrl?: string;
  /** Custom fetch, for tests or older runtimes. */
  fetch?: typeof fetch;
  userAgent?: string;
}

export type Json = any;

export interface SaxsocClient {
  baseUrl: string;
  company(): Promise<Json>;
  programs(): Promise<Json>;
  program(id: string): Promise<Json>;
  compare(): Promise<Json>;
  search(query: string, options?: { limit?: number }): Promise<Json>;
  nextStep(intent?: 'consultation' | 'freebie' | 'webinar'): Promise<Json>;
  ask(query: string): Promise<Json>;
  griffe(): Promise<Json>;
  griff(id: string): Promise<Json>;
  availability(type?: 'consultation' | 'play-analysis'): Promise<Json>;
  workshops(): Promise<Json>;
}

export declare function createClient(options?: ClientOptions): SaxsocClient;
export default createClient;
