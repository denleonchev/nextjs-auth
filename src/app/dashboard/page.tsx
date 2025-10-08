import { auth, currentUser } from "@clerk/nextjs/server";

export default async function Home() {
  const currentUserObj = await currentUser();
  const authObj = await auth();
  console.log("currentUserObj", currentUserObj);
  console.log("authObj", authObj);

  return (
    <div>Dashboard</div>
  );
}
