import React from 'react';
import { ReviewCardSkeleton } from '../components/skeletons/ReviewCardSkeleton';
const ReviewLoading = () => {
    return (
        <div className="grid my-5 grid-cols-4 gap-5">
            {
                [...Array(12)].map((_,index)=> <ReviewCardSkeleton key={index} ></ReviewCardSkeleton> )
}
        </div>
    );
};

export default ReviewLoading;