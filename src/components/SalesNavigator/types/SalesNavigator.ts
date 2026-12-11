import type { Status } from "../schemas/filters";

export type SalesNavigatorResult = {
  id: string | number;
  title?: string;
  name?: string;
  image?: string;
  status: Status;
  area?: number;
  floor?: number | string;
  rooms?: number;
  price?: number;
};