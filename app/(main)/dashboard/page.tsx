
import { CheckUser } from "@/app/api/user/route"
import { redirect } from "next/navigation";



const dashboardPage = async() => {

const user=await CheckUser();
if(!user) redirect("/sign-in");


  return (
    <div className="p-5">
       <h1 className="text-xl font-medium">Welcome , {user.name}</h1>
       <p className="text-muted-foreground">Your id is {user.id}</p>
    </div>
  )
}

export default dashboardPage
