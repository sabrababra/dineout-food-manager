import React from 'react';
import PlusButton from './PlusButton';
import MinusButton from './MinusButton';

const FoodItem = ({ item, onSave, onRemove, isSelect }) => {
    const { img, alt, foodName, price } = item
    return (
        <div
            className="bg-gray-700 bg-opacity-30 rounded-md p-3 mb-3 flex justify-between items-center hover:bg-opacity-40 transition-all duration-300">
            <div className="flex items-center">
                <div className="w-12 h-12   flex items-center justify-center mr-3">
                    <img src={img} alt={alt} className="w-10 h-10" />
                </div>
                <div>
                    <h3 className="font-medium">{foodName}</h3>
                    <p className="text-xs text-gray-400">BDT {price}</p>
                </div>
            </div>
            {isSelect ?
                <MinusButton
                    onClick={onRemove}
                /> :
                <PlusButton
                    onClick={onSave}
                />
            }

        </div>
    );
};

export default FoodItem;