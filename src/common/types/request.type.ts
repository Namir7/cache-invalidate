type method = 'GET' | 'POST' | 'PATCH' | 'DELETE';

export type Request = {
  method: method;
  url: string;
  params: Record<string, string>;
  query: Record<string, string>;
  body: Record<string, unknown>;
  headers: Record<string, string>;
};
