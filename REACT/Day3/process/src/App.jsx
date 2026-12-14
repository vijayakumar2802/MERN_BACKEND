import ProductCard from "./Components/ProductCard";
import CustomButton from "./Components/CustomButton";
import studentImage from "./assets/student.jpg";

function App() {
    return (
         <div className="min-h-screen bg-gray-100 p-6">

      
      <h1 className="text-3xl font-bold text-center text-blue-700 mb-8">
        Student Learning Portal
      </h1>

    
      <div className="max-w-sm mx-auto mb-6">
        <img
          src={studentImage}
          alt="Student"
          className="w-full h-52 object-cover rounded-xl shadow-lg"
        />
      </div>

     
      <div className="max-w-md mx-auto space-y-5">

        <ProductCard title="Student Details">
          <p className="text-gray-700 mb-2">
            Name: Vijaya Kumar
          </p>

          <p className="text-gray-700">
            Course: Full Stack Development
          </p>
        </ProductCard>

        
        <ProductCard title="Class Timing">
          <p className="text-gray-700">
            12 PM to 2 PM
          </p>
        </ProductCard>

        <div className="flex justify-center gap-4">

          <CustomButton color="blue">
            Save
          </CustomButton>

          <CustomButton color="red">
            Delete
          </CustomButton>

        </div>

      </div>

    </div>
    );
}

export default App;