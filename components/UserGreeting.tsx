import { redirect } from "next/navigation";
import { CheckUser } from "@/lib/actions/user";

const UserGreeting = async () => {
  const user = await CheckUser();
  if (!user) redirect("/sign-in");

  return (
    <div className="p-5">
      <h1 className="text-xl font-medium">Welcome, {user.name}</h1>
      <p className="text-muted-foreground">Your id is {user.id}</p>
    </div>
  );
};

export default UserGreeting;