
import { useNavigate } from 'react-router-dom'

const Students = () => {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-blue-50 flex flex-col justify-center items-center">

      <div className="bg-white p-10 rounded-2xl shadow-xl text-center">

        <h1 className="text-4xl font-bold text-blue-600 mb-4">
          Students Details
        </h1>

        <p className="text-gray-500 text-lg mb-6">
          Welcome to the Students page
        </p>

        <div className="bg-blue-100 p-5 rounded-xl mb-6">
          <h2 className="text-xl font-bold">
            Student Portal
          </h2>

          <p className="text-gray-600 mt-2">
            View and manage student information.
          </p>
        </div>

        <div className="flex gap-3 justify-center">

          <button
            onClick={() => navigate(-1)}
            className="bg-blue-600 text-white px-6 py-3 rounded-full"
          >
            ← Go Back
          </button>

          <button
            onClick={() => navigate('/')}
            className="bg-green-600 text-white px-6 py-3 rounded-full"
          >
            Home →
          </button>

        </div>
      </div>
    </div>
  )
}

export default Students
