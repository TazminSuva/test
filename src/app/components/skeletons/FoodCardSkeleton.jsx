const FoodCardSkeleton = () => {
  return (
    <div className="w-full max-w-sm bg-white rounded-xl shadow-md overflow-hidden animate-pulse">
      
      {/* Image Skeleton */}
      <div className="h-48 bg-gray-300" />

      {/* Content Skeleton */}
      <div className="p-4 space-y-4">
        
        {/* Title */}
        <div className="h-4 bg-gray-300 rounded w-3/4" />
        <div className="h-4 bg-gray-300 rounded w-1/2" />

        {/* Price */}
        <div className="h-6 bg-gray-300 rounded w-1/3" />

        {/* Buttons */}
        <div className="flex gap-3 pt-2">
          <div className="h-10 bg-gray-300 rounded-lg w-full" />
          <div className="h-10 bg-gray-300 rounded-lg w-full" />
        </div>
      </div>
    </div>
  );
};

export default FoodCardSkeleton;
