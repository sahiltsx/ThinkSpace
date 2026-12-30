import { redirect } from "next/navigation";
import { CheckUser } from "@/lib/actions/user";
import { getWorkspaceScope } from "@/lib/workspaceScope";
import prisma from "@/lib/db";
import { workspaceCardSelect } from "@/lib/workspaceStatus";

const UserGreeting = async () => {
  const user = await CheckUser();
  if (!user) redirect("/sign-in");

  const {orgName,where}=await getWorkspaceScope(user.id);
  const workspaces=await prisma.workspace.findMany({
    where,
    select:workspaceCardSelect,
  })
  return (
    <div className="p-5">
      <h1 className="text-xl font-medium">Welcome, {user.name}</h1>
      <p className="text-muted-foreground">Your id is {user.id}</p>
    </div>
  );
};

export default UserGreeting;