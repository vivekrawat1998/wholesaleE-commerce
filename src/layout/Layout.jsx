import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar/NAvbar';
// a

const Layout = () => {


    return (
        <>
            <Navbar />
            <Outlet />
            {/* <Footer /> */}
        </>
    )
}

export default Layout