import { useState, useEffect } from 'react';
import Header from './Header';
import Footer from './Footer';
import { Outlet, useLocation } from 'react-router-dom';
import FloatingChatButton from '../Common/FloatingChatButton'; 
import Pointer from '../Common/Pointer';
import Loading from '../Loading';

const Layout = () => {
  const location = useLocation();
  const [isLoading, setIsLoading] = useState(true);

  const authRoutes = ['/login', '/signup'];
  const isAuthRoute = authRoutes.includes(location.pathname);

  // Simulate initial app loading
  useEffect(() => { 
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  // Show loading screen on route changes
  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 800);

    return () => clearTimeout(timer);
  }, [location.pathname]);
 
  if (isLoading) {
    return <Loading />;
  }

  return (
    <>
      {/* Global Pointer */}
      <Pointer/>

      {!isAuthRoute && <Header/>}
      
      <main className={`main-content ${isAuthRoute ? 'auth-page' : ''}`}>
        <Outlet/>
        <FloatingChatButton/>
      </main> 
      
      {!isAuthRoute && <Footer/>}
    </>
  );
};

export default Layout;