import { cacheLife } from "next/cache";

export default async function AnneeCopyright() {
  "use cache";
  cacheLife("hours");

  return new Date().getFullYear();
}
