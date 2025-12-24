import React from 'react';
import ReviewsPage from './ReviewsPage';
export const metadata = {
 // title: "Yatun khaijan",
 title:{
    absolute:"Satiesfied User",
 },
  description: "Best FastFood",
};
const AllReviews = () => {
    return (
        <div>
            <ReviewsPage></ReviewsPage>
        </div>
    );
};

export default AllReviews;