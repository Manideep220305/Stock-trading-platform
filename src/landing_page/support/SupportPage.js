import React from 'react';
import Navbar from '../Navbar';
import Footer from '../Footer';
import CreateTickets from './CreateTickets';
import Hero from './Hero';


function SupportPage(){
    return (
        <>        
        <Navbar/>
        <Hero/>
        <CreateTickets/>
        <Footer/>
        </>

    )
}

export default SupportPage;