import Home from "./Home";
import About from "./About";
import Contact from "./Contact";
import Service from "./Service";
import HomeClass from"./Classcomponents/HomeClass";
import AboutClass from "./Classcomponents/AboutClass";
import Greeting from "./Greeting";

function App() {
  let name = "Karthik";
  let age = 22;
  let n = 1223456789;
  return(
   <div>
    <h1>Welcome to React</h1>
    <Home />
    <HomeClass />
    <About />
    <AboutClass />
    <Contact />
    <Service n={n} />
    <Greeting fn={name} age={age} fc="black" />
   </div>
  );
}
export default App;