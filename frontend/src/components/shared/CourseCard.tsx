import React from 'react';
import { Link } from 'react-router-dom';
import { Course } from '@/types';
import { Button } from '@/components/ui/button';
import { useCart } from '@/contexts/CartContext';
import { Star, Users, Clock } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface CourseCardProps {
  course: Course;
  enrolled?: boolean;
}

export const CourseCard: React.FC<CourseCardProps> = ({ course, enrolled = false }) => {
  const { addToCart, cart } = useCart();
  
  const items = Array.isArray(cart?.items) ? cart.items : [];
  const isInCart = items.some(item => item.courseId === course.id);
  
  // Format price to INR
  const formattedPrice = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(course.price);
  
  const getLevelColor = (level: string) => {
    switch (level) {
      case 'beginner':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'intermediate':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'advanced':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const initial =
    course?.creator && course.creator.name && typeof course.creator.name === "string"
      ? course.creator.name.charAt(0).toUpperCase()
      : "?";

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden card-hover border border-gray-100">
      {/* Course Image */}
      <Link to={enrolled ? `/dashboard/courses/${course.id}` : `/courses/${course.id}`}>
        <div className="relative h-48 w-full overflow-hidden">
          <img
                      src={ `https://lms.threatexpert.cloud//uploads/${course.thumbnail}`     
                      }
                      alt={course.title}
                      className="w-full h-40 object-cover rounded mb-3"
                    //   onError={(e) => (e.currentTarget.src = "https://via.placeholder.com/400x160?text=No+Image")}
                    />
          {enrolled && (
            <div className="absolute top-2 right-2">
              <Badge className="bg-green-500">Enrolled</Badge>
            </div>
          )}
        </div>
      </Link>
      
      {/* Course Content */}
      <div className="p-5">
        <div className="flex items-center justify-between mb-2">
          <Badge className={cn("font-normal", getLevelColor(course.level))}>
            {course.level
              ? course.level.charAt(0).toUpperCase() + course.level.slice(1)
              : "Unknown"}
          </Badge>
          <div className="flex items-center">
            <Star className="h-4 w-4 text-yellow-500 mr-1" fill="currentColor" />
            <span className="text-sm">{course.rating}</span>
          </div>
        </div>
        
        <Link to={enrolled ? `/dashboard/courses/${course.id}` : `/courses/${course.id}`}>
          <h3 className="text-lg font-semibold mb-2 text-accardme-blue-dark hover:text-accardme-purple transition-colors">
            {course.title}
          </h3>
        </Link>
        
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">
          {course.description}
        </p>
        
        <div className="flex items-center text-gray-500 text-sm mb-4">
          <Clock className="h-4 w-4 mr-1" />
          <span className="mr-3">{course.duration}</span>
          <Users className="h-4 w-4 mr-1" />
          <span>{course.enrollmentCount} students</span>
        </div>
        
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-500">Instructor</p>
            <p className="text-sm font-medium">
              {course.creator?.name || "Unknown Instructor"}
            </p>
          </div>
          <div className="text-right">
            <p className="text-xl font-bold text-accardme-purple">{formattedPrice}</p>
          </div>
        </div>
        
        {!enrolled && (
          <div className="mt-4 flex gap-2">
            <Button 
              className="w-1/2 bg-accardme-purple hover:bg-accardme-purple-dark"
              onClick={() => window.location.href = `/courses/${course.id}`}
            >
              Details
            </Button>
            <Button 
              className={`w-1/2 ${isInCart ? 'bg-green-600 hover:bg-green-700' : 'bg-accardme-purple-light hover:bg-accardme-purple'}`}
              onClick={() => addToCart({
                courseId: course.id,
                title: course.title,
                price: course.price,
                thumbnail: course.thumbnail,
                educatorName: course.instructor
              })}
              disabled={isInCart}
            >
              {isInCart ? 'In Cart' : 'Add to Cart'}
            </Button>
          </div>
        )}
        
        {enrolled && (
          <div className="mt-4">
            <Button 
              className="w-full bg-accardme-purple hover:bg-accardme-purple-dark"
              onClick={() => window.location.href = `/dashboard/courses/${course.id}`}
            >
              Continue Learning
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};
