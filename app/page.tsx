// app/page.tsx
import Gallery from "./gallery";
import { User } from "./types/user";

export const revalidate = 0;

async function fetchUsers(): Promise<User[]> {
  const res = await fetch("https://jsonplaceholder.typicode.com/users", {
    cache: "no-store",
  });
  if (!res.ok) {
    throw new Error(`Failed to fetch users [status ${res.status}]`);
  }
  return res.json();
}

export default async function Page() {
  const users = await fetchUsers();
  return <Gallery users={users} />;
}
