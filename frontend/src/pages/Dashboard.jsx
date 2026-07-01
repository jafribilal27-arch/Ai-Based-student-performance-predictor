import Sidebar from "../components/Sidebar"

export default function Dashboard() {

  return (

    <div className="flex">

      <Sidebar />

      <div className="flex-1 bg-gray-100 min-h-screen p-10">

        <h1 className="text-5xl font-bold">
          Dashboard
        </h1>

        <p className="text-gray-500 mt-3 text-xl">
          Welcome back Admin 👋
        </p>

      </div>

    </div>

  )

}