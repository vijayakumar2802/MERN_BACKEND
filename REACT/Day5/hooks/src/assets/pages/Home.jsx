
import { useNavigate } from 'react-router-dom'

const Home = () => {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-gradient from-blue-100 to-purple-100 flex flex-col justify-center items-center p-6">

      <h1 className="text-5xl font-bold text-blue-700 mb-5">
        Welcome to Student Portal
      </h1>

      <p className="text-lg text-gray-600 mb-8">
        Your journey to knowledge and success starts here.
      </p>

      <button
        onClick={() => navigate('/about')}
        className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full shadow-lg"
      >
        Explore More →
      </button>

    </div>
  )
}

export default Home
