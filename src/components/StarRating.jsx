import React from 'react';

const StarRating = ({ rating }) => {
    const stars = [1, 2, 3, 4, 5]; // Array representing 5 stars

    return (
        <div className="flex items-center gap-1">
            {stars.map((star, index) => (
                <svg
                    key={index}
                    className={`h-5 w-5 ${star <= rating ? 'text-yellow-500' : 'text-gray-300'}`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path
                        fillRule="evenodd"
                        d="M10 2.04983L12.2446 7.65082L18.5858 7.99583L13.5148 11.3192L15.7594 16.9202L10 13.6967L4.24055 16.9202L6.48518 11.3192L1.41421 7.99583L7.75545 7.65082L10 2.04983Z"
                        clipRule="evenodd"
                    />
                </svg>
            ))}
        </div>
    );
};

export default StarRating;
