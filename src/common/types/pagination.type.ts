export type CommonPagination = {
  page: number;
  step: number;
};

export type Paginated<T> = {
  items: T[];
  page: number;
  step: number;
  total: number;
};
