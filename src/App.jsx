import Navbar from "./components/navbar/Navbar";
import Home from "./components/Home";
import Explore from "./components/Explore";
import Footer from "./components/footer/Footer";
import Variety from "./components/Variety";
const App = () => {

  return (
    
     <div className="min-h-screen  bg-gradient-to-r from-white via-pink-100 to-white">
        <Navbar />
        <Home />
        <Explore />
        <Variety/>
        <Footer />
     </div>
  );
};

export default App;
