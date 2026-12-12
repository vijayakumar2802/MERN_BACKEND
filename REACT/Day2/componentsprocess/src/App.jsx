import Greeting from "./components/Greeting";
import Employee from "./components/Employee";
import Header from "./components/Header";
import MainContent from "./components/MainContent";
import Contact from "./components/Contact";
function App() {
    return (
        <div>
            <Greeting />
            <Employee/>
            <Header/>
            <MainContent/>
            <Contact/>
        </div>
    );
}

export default App;