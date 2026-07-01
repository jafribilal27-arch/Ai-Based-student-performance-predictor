import { Link } from "react-router-dom"
 export default function Sidebar() {

  return (

   <div className="flex flex-col gap-8 mt-16 text-2xl">

  <Link to="/dashboard">
    Dashboard
  </Link>

  <Link to="/prediction">
    Predictions
  </Link>

  <Link to="/login">
    Login
  </Link>

</div>

  )

}