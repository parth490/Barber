import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Layout from './Components/Layout/Layout'; 
import './App.css';
import Home from './pages/home/home';
import ServiceSlider from './pages/home/home';    
import Explore from './pages/explore/explore';
import Messages from './pages/messages/messages';
import SalonDetails from './pages/salondetails/salondetails';
import Booking from './pages/booking/booking';
import Services from './pages/services/services';
import Contact from './pages/contact/contact';
import About from './pages/about/about';
import Faq from './pages/faq/faq';
import Privacy from './pages/privacy/privacy';
import SignUp from './pages/signup/SignUp';
import Login from './pages/login/login';  
import TopRated from './pages/toprated/TopRated';
import Profile from './pages/profile/profile';

function App() {
  return ( 
    <BrowserRouter>
        <Routes >
            <Route element={<Layout />}>  
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<SignUp />} /> 
            <Route path="/" element={<Home />} /> 
            <Route path="/" element={<ServiceSlider />} />
            <Route path="/explore" element={<Explore />} />
            <Route path="/messages" element={<Messages />} />
            <Route path="/salon-details" element={<SalonDetails />} />
            <Route path="/booking" element={<Booking />} />
            <Route path="/services" element={<Services />} /> 
            <Route path="/contact" element={<Contact />} />
            <Route path="/about" element={<About />} /> 
            <Route path="/faq" element={<Faq />} />
            <Route path="/privacy" element={<Privacy />} /> 
            <Route path="/toprated" element={<TopRated />} />  
            <Route path="/profile/*" element={<Profile />} />
            </Route>
        </Routes>
    </BrowserRouter>
  );
}

export default App;
