import React from 'react';
import OrderSummary from './OrderSummary';
import OrderReports from './OrderReports';

const SummaryAndReports = ({ orderData, setOrderData }) => {
    return (
        <div className="md:col-span-2 h-[calc(100vh_-_130px)]">
            <OrderSummary orderData={orderData} />
            <OrderReports
                orderData={orderData}
                setOrderData={setOrderData}
            />

        </div>
    );
};

export default SummaryAndReports;