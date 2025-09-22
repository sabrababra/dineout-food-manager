import React from 'react';

const OrderSummaryCard = ({ amount, title  }) => {
    // Determine colors based on title
    let textColor = '';
    let badgeColor = '';

    if (title === 'Total Order') {
        textColor = 'text-yellow-500';
        badgeColor = 'bg-yellow-800 bg-opacity-50  text-yellow-200';
    } else if (title === 'Pending') {
        textColor = 'text-red-500';
        badgeColor = 'bg-red-800 bg-opacity-50 text-red-200';
    } else if (title === 'Delivered') {
        textColor = 'text-green-500';
        badgeColor = 'bg-green-800 bg-opacity-50 text-green-200';
    }

    return (
        <div className="bg-[#2b2b2b] rounded-lg p-4 relative overflow-hidden">
            <div className={`text-5xl font-bold mb-2 ${textColor}`}>{amount}</div>
            <div className={`text-xs font-medium px-3 py-1 rounded-full inline-block ${badgeColor}`}>
                {title}
            </div>
        </div>
    );
};

export default OrderSummaryCard;
