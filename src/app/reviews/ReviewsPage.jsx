"use client";
import React, { useEffect, useState } from 'react';
import ReviewCard from '../components/cards/ReviewCard';
import ReviewLoading from './ReviewLoading';
import { Anek_Bangla } from 'next/font/google';
const anek=Anek_Bangla({
    weight:["400"],
});
const ReviewsPage = () => {
    const [reviews, setReviews] =useState([]);
        const [loading, setLoading] =useState(true);

    useEffect(()=>{
        fetch("https://taxi-kitchen-api.vercel.app/api/v1/reviews")
        .then ((res)=>res.json())
        .then((data)=>{  
            setReviews(data.reviews || []);
            setLoading(false);
    });

    },[]);
    if(loading){
        return <ReviewLoading></ReviewLoading>
    }
    return (
        <div className={anek.className}>
            <h2 className="text-4xl font-bold"> Total <span className="text-yellow-500">{reviews.length} </span> Reviews</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2 ">
            {
                reviews.map((rev)=>(
                    <ReviewCard review={rev} key={rev.id}></ReviewCard>
                ))
            }
             </div>
             </div>
    );
   
};

export default ReviewsPage;