import { useNavigate } from "react-router-dom"

export default function LoginPage() {

  const navigate = useNavigate()

  return (

    <div className="min-h-screen flex">

      <div className="w-1/2 bg-gradient-to-b from-blue-950 to-purple-700 text-white p-20 flex flex-col justify-center">

        <h1 className="text-6xl font-bold leading-tight">

          AI-Based <br />
          Student Performance <br />
          Predictor

        </h1>

      </div>

      <div className="w-1/2 flex items-center justify-center bg-white">

        <div className="w-[450px] bg-white shadow-2xl rounded-3xl p-10">

          <h1 className="text-5xl font-bold text-center">
            Welcome Back!
          </h1>

          <input
            type="email"
            placeholder="Email"
            className="w-full border p-4 rounded-xl mt-10"
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full border p-4 rounded-xl mt-5"
          />

          <button
            onClick={() => navigate("/dashboard")}
            className="w-full bg-purple-600 text-white p-4 rounded-xl mt-8 text-xl"
          >
            Login
          </button>

        </div>

      </div>

    </div>

  )

}