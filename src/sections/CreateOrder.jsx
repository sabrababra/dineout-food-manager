import React, { useState } from 'react';
import CustomerInput from '../components/CustomerInput';
import hamburger from '../assets/hamburger.svg';
import chicken from '../assets/chicken.svg';
import submarine from '../assets/submarine.svg';
import pizza from '../assets/pizza.svg';
import frenchFired from '../assets/french-fried.svg';
import crispyChicken from '../assets/cripy-chicken.svg';
import lemonMint from '../assets/lemon-mint.svg';
import FoodItem from '../components/FoodItem';
import PlaceOrderBtn from '../components/PlaceOrderBtn';

const FoodItems = [
    {
        id: 1,
        img: hamburger,
        alt: "Hamburger",
        foodName: "Hamburger",
        price: 300,
    },
    {
        id: 2,
        img: chicken,
        alt: "Chicken Nuggets",
        foodName: "Chicken Nuggets",
        price: 300,
    },
    {
        id: 3,
        img: submarine,
        alt: "Submarine Sandwich",
        foodName: "Submarine Sandwich",
        price: 300,
    },
    {
        id: 4,
        img: pizza,
        alt: "Pizza slices",
        foodName: "Pizza slices",
        price: 300,
    },
    {
        id: 5,
        img: frenchFired,
        alt: "French Fried",
        foodName: "French Fried",
        price: 120,
    },
    {
        id: 6,
        img: crispyChicken,
        alt: "Crispy Chicken",
        foodName: "Crispy Chicken",
        price: 150,
    },
    {
        id: 7,
        img: lemonMint,
        alt: "Lemon Mint",
        foodName: "Lemon Mint",
        price: 70,
    },
]

const CreateOrder = ({ orderData, setOrderData }) => {
    const [formData, setFormData] = useState({
        name: '',
        items: []
    });

    const handleAddItem = (item) => {
        const newItem = [...formData.items, item];
        setFormData({ ...formData, items: newItem })
    }

    const handleRemoveItem = (item) => {
        const updateItem = formData.items.filter(x => x.id !== item.id);
        setFormData({ ...formData, items: updateItem })
    }

    const totalPrice = formData.items.reduce((acc, item) => acc + item.price, 0);

    const onSubmit = () => {
        // if (formData.name === '') {
        //     alert('Please enter your name');
        //     return;
        // }
        // if (formData.items.length === 0) {
        //     alert('Please select at least one item');
        //     return;
        // }
        const order = {
            id: orderData.length + 1,
            name: formData.name,
            items: formData.items?.length,
            amount: totalPrice,
            status: 'pending',
        }

        const newOrder = [...orderData, order];
        setOrderData(newOrder)
        setFormData({
            name: '',
            items: []
        })
    }


    return (
        <div className="bg-cardbg rounded-lg p-6 h-[calc(100vh_-_130px)]">
            <h2 className="text-xl font-bold mb-1">CREATE ORDER</h2>
            <p className="text-gray-400 text-sm mb-4">Accurately fulfill customer orders based on a precise understanding of their requirements.</p>
            {/* <!-- Customer Name --> */}
            <CustomerInput
                value={formData.name}
                onChange={e => setFormData({ ...formData, name: e.target.value })}

            />
            {/* <!-- Choose Items --> */}
            <div className="mb-4">
                <label className="block text-sm font-medium mb-2">Choose Items</label>
                <div className="items-container">
                    {
                        FoodItems.map(item => <FoodItem
                            key={item.id}
                            item={item}
                            isSelect={formData.items.find(x => x.id === item.id) ? true : false}
                            onSave={() => handleAddItem(item)}
                            onRemove={() => handleRemoveItem(item)}
                        />)
                    }
                </div>
            </div>

            <PlaceOrderBtn
                priceValue={totalPrice}
                onSubmit={onSubmit}
            />
        </div>

    );
};

export default CreateOrder;