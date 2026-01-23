import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../contexts/CartContext';
import { CartItem } from '../../types/payment';

interface CourseCardProps {
  course: {
    id: string;
    title: string;
    description: string;
    price: number;
    thumbnail: string;
    instructor: string;
  };
}

export const CourseCard: React.FC<CourseCardProps> = ({ course }) => {
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    const cartItem: CartItem = {
      courseId: course.id,
      title: course.title,
      price: course.price,
    };
    addToCart(cartItem);
  };

  return (
    <div
      className="bg-white rounded-lg shadow-md overflow-hidden cursor-pointer hover:shadow-lg transition-shadow duration-300"
      onClick={() => navigate(`/course/${course.id}`)}
    >
       <img
                      src={ `https://lms.threatexpert.cloud//uploads/${course.thumbnail}`     
                      }
                      alt={course.title}
                      className="w-full h-40 object-cover rounded mb-3"
                    //   onError={(e) => (e.currentTarget.src = "https://via.placeholder.com/400x160?text=No+Image")}
                    />
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          {course.title}
        </h3>
        <p className="text-sm text-gray-600 mb-2">{course.instructor}</p>
        <p className="text-sm text-gray-500 mb-4 line-clamp-2">
          {course.description}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-lg font-bold text-gray-900">
            ₹{course.price.toLocaleString()}
          </span>
          <button
            onClick={handleAddToCart}
            className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}; 