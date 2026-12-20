
import { useNavigate } from 'react-router-dom'

const About = () => {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-purple-50 flex flex-col justify-center items-center gap-6">

      <h1 className="text-5xl font-bold text-purple-700">
        About Us
      </h1>

      <p className="text-lg text-gray-600">
        This is the About page.
      </p>

      <div className="flex gap-4">

        <button
          onClick={() => navigate(-1)}
          className="bg-gray-600 text-white px-6 py-3 rounded-full"
        >
          ← Go Back
        </button>

        <button
          onClick={() => navigate('/students')}
          className="bg-purple-600 text-white px-6 py-3 rounded-full"
        >
          Next Page →
        </button>

      </div>
    </div>
  )
}

export default About
