import React from 'react';
import OrderSummaryCard from '../components/OrderSummaryCard';

const OrderSummary = ({ orderData }) => {
    return (
        <div>
            <h2 className="text-xl font-bold mb-4">Order Summary</h2>
            <div className="grid grid-cols-3 gap-4 mb-6">
                <OrderSummaryCard
                    amount={orderData.length}
                    title="Total Order"
                />
                <OrderSummaryCard
                    amount={orderData.filter(order => order.status === 'pending').length}
                    title="Pending"
                />
                <OrderSummaryCard
                    amount={orderData.filter(order => order.status === 'delivered').length}
                    title="Delivered"
                />
            </div>
        </div>
    );
};

export default OrderSummary;