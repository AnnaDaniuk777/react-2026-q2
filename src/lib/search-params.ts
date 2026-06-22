export function buildHomeHref(params: {
  q?: string;
  page?: number;
  details?: string;
}) {
  const query: Record<string, string> = {};

  if (params.q) {
    query.q = params.q;
  }
  if (params.page && params.page > 1) {
    query.page = String(params.page);
  }
  if (params.details) {
    query.details = params.details;
  }

  return { pathname: '/' as const, query };
}
