import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "../api/auth/[...nextauth]/route";

export default async function ProtectedLayout({ children }) {
  const session = await getServerSession(authOptions);
  console.log(session)
console.log("This is session: ", session)
  if (!session) {
    redirect("/login");
  }

  return <>{children}</>;
}
