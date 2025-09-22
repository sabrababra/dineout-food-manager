import React, { useState } from 'react';
import CreateOrder from '../sections/CreateOrder';
import SummaryAndReports from '../sections/SummaryAndReports';

const MainContent = () => {
    const [orderData, setOrderData] = useState([]);

    return (
        <div className='grid grid-cols-1 md:grid-cols-3 gap-6 mt-6 flex-grow' >
            <CreateOrder
                orderData={orderData}
                setOrderData={setOrderData}
            />
            <SummaryAndReports
                orderData={orderData}
                setOrderData={setOrderData}
            />
        </div >
    );
};

export default MainContent;