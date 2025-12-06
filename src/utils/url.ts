export const sortUrlQueryParams = (url: string): string => {
  const [baseUrl, queryString] = url.split('?');

  if (!queryString) return url;

  const params = new URLSearchParams(queryString);

  const sortedEntries = Array.from(params.entries()).sort(([a], [b]) =>
    a.localeCompare(b),
  );

  const sortedQuery = new URLSearchParams(sortedEntries).toString();

  return `${baseUrl}?${sortedQuery}`;
};
