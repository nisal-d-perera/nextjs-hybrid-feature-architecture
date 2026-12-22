export type Page<T> = {
  items: T[];
  page: number;
  pageCount: number;
  total: number;
};
