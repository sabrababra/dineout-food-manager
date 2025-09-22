import React from 'react';

const PlaceOrderBtn = ({ priceValue, onSubmit }) => {
    return (
        <button
            onClick={onSubmit}
            className="w-full bg-primary hover:bg-opacity-90 text-white font-medium py-3 rounded-full transition-all duration-300 hover:shadow-lg transform hover:-translate-y-1">
            Place Order (BDT {priceValue || 0})
        </button>
    );
};

export default PlaceOrderBtn;