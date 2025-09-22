import React, { useState } from 'react';
import Filter from '../components/Filter';
import OrderTableRow from '../components/OrderTableRow';

const OrderReports = ({ orderData, setOrderData }) => {
    const [filterValue, setFilterValue] = useState('all');

    const handleDelete = (id) => {
        const updateOrders = orderData.filter(x => x.id !== id);
        setOrderData(updateOrders)
    }

    const handleDeliver = (id) => {
        console.log('Delivering order with ID:', id);
        const updateOrders = orderData.map(item => {
            if (item.id === id) {
                return { ...item, status: 'delivered' }
            }
            return item;
        })
        setOrderData(updateOrders)
    }

    const getFilterData = () => {
        if (filterValue === 'delivered') {
            const deliveredOrders = orderData.filter(x => x.status === 'delivered');
            return deliveredOrders.sort((a, b) => b.id - a.id);
        } else if (filterValue === 'pending') {
            const pendingOrders = orderData.filter(x => x.status === 'pending');
            return pendingOrders.sort((a, b) => b.id - a.id);
        } else {
            return orderData.sort((a, b) => b.id - a.id);
        }
    }

    return (
        <div>
            <div className="flex justify-between">
                <h2 className="text-xl font-bold mb-4">Order Reports</h2>
                <Filter
                    options={[
                        { value: 'all', label: 'All' },
                        { value: 'pending', label: 'Pending' },
                        { value: 'delivered', label: 'Delivered' }
                    ]}
                    value={filterValue}
                    onChange={(e) => setFilterValue(e.target.value)}

                />
            </div>
            <div className="bg-cardbg rounded-lg p-4">
                <div className="reports-container">
                    <table className="min-w-full">
                        <thead>
                            <tr className="text-left text-sm">
                                <th className="pb-3 font-medium">ID</th>
                                <th className="pb-3 font-medium">Customer Name</th>
                                <th className="pb-3 font-medium">Items</th>
                                <th className="pb-3 font-medium">Amount</th>
                                <th className="pb-3 font-medium">Status</th>
                                <th className="pb-3 font-medium">Action</th>
                            </tr>
                        </thead>
                        <tbody className="text-sm">
                            {getFilterData().map(item => <OrderTableRow
                                key={item.id}
                                item={item}
                                onDelete={() => handleDelete(item.id)}
                                onDeliver={() => handleDeliver(item.id)}
                            />)}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default OrderReports;