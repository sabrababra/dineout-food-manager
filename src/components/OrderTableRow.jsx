import React from 'react';

const OrderTableRow = ({ item, onDelete, onDeliver }) => {
    const { id, name, items, amount, status } = item;
    return (
        <tr className="border-t border-gray-700">
            <td className="py-3">
                {id}
            </td>
            <td className="py-3">
                {name}
            </td>
            <td className="py-3">
                {items}
            </td>
            <td className="py-3">
                {amount}
            </td>
            <td className="py-3">
                {
                    status === 'pending' ?
                        <span className="text-red-500">PENDING</span>
                        :
                        <span className="text-green-500">DELIVERED</span>
                }

            </td>
            <td className="py-3">
                <button
                    onClick={onDelete}
                    className="bg-gray-800 hover:bg-red-600 text-xs px-3 py-1 rounded-full mr-1 transition-colors duration-300">Delete</button>
                {status === 'pending' && <button
                    onClick={onDeliver}
                    className="bg-gray-800 hover:bg-green-600 text-xs px-3 py-1 rounded-full transition-colors duration-300">
                    DELIVER
                </button>}
            </td>
        </tr>
    );
};

export default OrderTableRow;