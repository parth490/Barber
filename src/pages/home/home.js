import React from 'react';
import MainBanner from '../../Components/MainBanner';
import ServiceSlider from '../../Components/ServiceSlider';
import TopRatedProduct from '../../Components/TopRatedProduct';
import Saloons from '../../Components/Saloons';
import LocalServices from '../../Components/LocalServices';

function Home() {
    return (
        <div className="pt-14 sm:pt-16">
            <MainBanner/>
            <ServiceSlider/>
            <TopRatedProduct/>
            <Saloons/>
            <LocalServices className='primary-top-padding primary-bottom-padding'/>
        </div>
    );
}

export default Home;    