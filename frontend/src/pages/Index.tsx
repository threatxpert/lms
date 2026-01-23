// import { useNavigate } from 'react-router-dom';
// import { MainLayout } from '@/components/layouts/MainLayout';
// import { Button } from '@/components/ui/button';
// import { CourseCard } from '@/components/shared/CourseCard';
// import { courses, Course } from '../data/mockData'; 
// import t1 from '../assets/images/collage-student-at-indian-collage-campus-2HFGHM0.jpg';
// import t2 from '../assets/images/download.webp';
// import t3 from '../assets/images/OIP (2).jpeg';

// const Index = () => {
//   const navigate = useNavigate();
//   const featuredCourses: Course[] = courses.slice(0, 3);

//   return (
//     <MainLayout>
//       {/* Hero Section */}
//       <section className="hero-gradient py-16 md:py-24">
//         <div className="container mx-auto px-4">
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
//             <div className="order-2 lg:order-1">
//               <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
//                 Learn Cybersecurity from Industry Experts
//               </h1>
//               <p className="text-xl text-gray-700 mb-8">
//                 Gain practical skills, earn certifications, and advance your career with BodhBox's comprehensive learning platform.
//               </p>
//               <div className="flex flex-wrap gap-4">
//                 <Button
//                   onClick={() => navigate('/courses')}
//                   size="lg"
//                   className="bg-accardme-purple hover:bg-accardme-purple-dark text-white"
//                 >
//                   Explore Courses
//                 </Button>
//                 <Button
//                   onClick={() => navigate('/signup')}
//                   size="lg"
//                   variant="outline"
//                   className="border-accardme-purple text-accardme-purple hover:bg-accardme-purple hover:text-white"
//                 >
//                   Sign Up
//                 </Button>
//               </div>
//             </div>
//             <div className="order-1 lg:order-2 flex justify-center">
//               <img
//                 src="/lovable-uploads/83c7b749-097f-4988-989c-9bcd7215993b.png"
//                 alt="BodhBox Logo"
//                 className="w-72 h-72 lg:w-96 lg:h-96 animate-float"
//               />
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Features Section */}
//       <section className="py-16 bg-white">
//         <div className="container mx-auto px-4">
//           <div className="text-center mb-12">
//             <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose BodhBox</h2>
//             <p className="text-lg text-gray-600 max-w-3xl mx-auto">
//               Our platform offers a comprehensive learning experience with features designed to help you succeed in the cybersecurity field.
//             </p>
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
//             {/* Feature 1 */}
//             <FeatureCard
//               title="Expert-Led Courses"
//               description="Learn from industry professionals with real-world experience in the cybersecurity field."
//               icon="shield"
//             />
//             {/* Feature 2 */}
//             <FeatureCard
//               title="Live Classes"
//               description="Join interactive live sessions with instructors and ask questions in real-time."
//               icon="calendar"
//             />
//             {/* Feature 3 */}
//             <FeatureCard
//               title="Certification"
//               description="Earn industry-recognized certificates to showcase your skills and knowledge."
//               icon="award"
//             />
//             {/* Feature 4 */}
//             <FeatureCard
//               title="AI Assistant"
//               description="Get help from our AI-powered assistant for your research and learning needs."
//               icon="cpu"
//             />
//           </div>
//         </div>
//       </section>

//       {/* Featured Courses Section */}
//       <section className="py-16 bg-accardme-background">
//         <div className="container mx-auto px-4">
//           <div className="flex justify-between items-center mb-8">
//             <h2 className="text-3xl font-bold text-gray-900">Featured Courses</h2>
//             <Button
//               onClick={() => navigate('/courses')}
//               variant="outline"
//               className="border-accardme-purple text-accardme-purple hover:bg-accardme-purple hover:text-white"
//             >
//               View All
//             </Button>
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//             {featuredCourses.map((course) => (
//               <CourseCard key={course.id} course={course} />
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Testimonials Section */}
//       <section className="py-16 bg-white">
//         <div className="container mx-auto px-4">
//           <div className="text-center mb-12">
//             <h2 className="text-3xl font-bold text-gray-900 mb-4">What Our Students Say</h2>
//             <p className="text-lg text-gray-600 max-w-3xl mx-auto">
//               Join thousands of students who have transformed their careers with our courses.
//             </p>
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//             <TestimonialCard
//               image={t1}
//               name="Riya Sharma"
//               testimonial="The hands-on approach helped me land a cybersecurity internship within months."
//             />
//             <TestimonialCard
//               image={t2}
//               name="Amit Patel"
//               testimonial="Live classes and mentorship made a huge difference in my confidence."
//             />
//             <TestimonialCard
//               image={t3}
//               name="Sneha Verma"
//               testimonial="The AI assistant is an absolute game-changer for quick learning support!"
//             />
//           </div>
//         </div>
//       </section>
//     </MainLayout>
//   );
// };

// export default Index;

// /** Reusable FeatureCard Component */
// const FeatureCard = ({
//   title,
//   description,
//   icon,
// }: {
//   title: string;
//   description: string;
//   icon: string;
// }) => {
//   return (
//     <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100 hover:shadow-lg transition-shadow">
//       <div className="w-12 h-12 bg-accardme-purple-lighter rounded-full flex items-center justify-center mb-4">
//         <i className={`lucide lucide-${icon} text-accardme-purple`} />
//       </div>
//       <h3 className="text-xl font-semibold mb-2">{title}</h3>
//       <p className="text-gray-600">{description}</p>
//     </div>
//   );
// };

// /** Reusable TestimonialCard Component */
// const TestimonialCard = ({
//   image,
//   name,
//   testimonial,
// }: {
//   image: string;
//   name: string;
//   testimonial: string;
// }) => {
//   return (
//     <div className="bg-accardme-background p-6 rounded-lg border border-gray-100">
//       <div className="mb-4">
//         <img src={image} alt={name} className="w-16 h-16 rounded-full mb-2" />
//         <h4 className="text-lg font-semibold">{name}</h4>
//       </div>
//       <p className="text-gray-700 text-sm">{testimonial}</p>
//     </div>
//   );
// };

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MainLayout } from '@/components/layouts/MainLayout';
import { Button } from '@/components/ui/button';
import { CourseCard } from '@/components/shared/CourseCard';
import { mockCourses } from '@/data/mockData';
import t3 from "../assest/images/OIP (2).jpeg"
import t2 from "../assest/images/download.webp"
import t1 from "../assest/images/collage-student-at-indian-collage-campus-2HFGHM0.jpg"

const Index = () => {
  const navigate = useNavigate();
  const [expandedCard, setExpandedCard] = useState<number | null>(null);
  const [featuredCourses, setFeaturedCourses] = useState<any[]>([]);
  const [loadingCourses, setLoadingCourses] = useState(true);
  
  // Fetch real courses from API
  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const response = await fetch('https://lms.threatexpert.cloud//api/courses?limit=3');
        if (response.ok) {
          const data = await response.json();
          // Map API response to match CourseCard props
          const courses = (data.data?.courses || []).map((course: any) => ({
            id: course.id,
            title: course.title,
            description: course.description,
            price: parseFloat(course.price),
            thumbnail: course.thumbnail,
            duration: course.duration,
            enrollmentCount: course.enrollmentCount || 0,
            level: 'beginner',
            rating: 4.5,
            creator: { name: 'Instructor' }, // Will be populated if API includes creator
          }));
          setFeaturedCourses(courses);
        }
      } catch (error) {
        console.error('Error fetching courses:', error);
      } finally {
        setLoadingCourses(false);
      }
    };
    
    fetchCourses();
  }, []);
  
  return (
    <MainLayout>
      {/* Hero Section */}
      <section className="hero-gradient py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div className="order-2 lg:order-1">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Learn Cybersecurity from Industry Experts
              </h1>
              <p className="text-xl text-gray-700 mb-8">
                Gain practical skills, earn certifications, and advance your career with BodhBox's comprehensive learning platform.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button 
                  onClick={() => navigate('/courses')}
                  size="lg" 
                  className="bg-accardme-purple hover:bg-accardme-purple-dark text-white"
                >
                  Explore Courses
                </Button>
                <Button 
                  onClick={() => navigate('/signup')}
                  size="lg" 
                  variant="outline" 
                  className="border-accardme-purple text-accardme-purple hover:bg-accardme-purple hover:text-white"
                >
                  Sign Up
                </Button>
              </div>
            </div>
            <div className="order-1 lg:order-2 flex justify-center">
              <img 
                src="/lovable-uploads/83c7b749-097f-4988-989c-9bcd7215993b.png" 
                alt="BodhBox Logo" 
                className="w-72 h-72 lg:w-96 lg:h-96 animate-float"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose BodhBox</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Our platform offers a comprehensive learning experience with features designed to help you succeed in the cybersecurity field.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Feature 1 */}
            <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-accardme-purple-lighter rounded-full flex items-center justify-center mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-accardme-purple">
                  <path d="M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16v-3"></path>
                  <circle cx="12" cy="12" r="4"></circle>
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Expert-Led Courses</h3>
              <p className="text-gray-600">
                Learn from industry professionals with real-world experience in the cybersecurity field.
              </p>
            </div>
            
            {/* Feature 2 */}
            <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-accardme-purple-lighter rounded-full flex items-center justify-center mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-accardme-purple">
                  <path d="M12 17v4"></path>
                  <path d="M8 21h8"></path>
                  <path d="M7 4v2"></path>
                  <path d="M17 4v2"></path>
                  <path d="M14 5H8a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2z"></path>
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Live Classes</h3>
              <p className="text-gray-600">
                Join interactive live sessions with instructors and ask questions in real-time.
              </p>
            </div>
            
            {/* Feature 3 */}
            <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-accardme-purple-lighter rounded-full flex items-center justify-center mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-accardme-purple">
                  <rect x="2" y="4" width="20" height="16" rx="2"></rect>
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Certification</h3>
              <p className="text-gray-600">
                Earn industry-recognized certificates to showcase your skills and knowledge.
              </p>
            </div>
            
            {/* Feature 4 */}
            <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-accardme-purple-lighter rounded-full flex items-center justify-center mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-accardme-purple">
                  <path d="M18 12h.01"></path>
                  <path d="M18 5h.01"></path>
                  <path d="M18 19h.01"></path>
                  <path d="M6 12h.01"></path>
                  <path d="M6 5h.01"></path>
                  <path d="M6 19h.01"></path>
                  <rect x="2" y="1" width="20" height="8" rx="2"></rect>
                  <rect x="2" y="15" width="20" height="8" rx="2"></rect>
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">AI Assistant</h3>
              <p className="text-gray-600">
                Get help from our AI-powered assistant for your research and learning needs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Courses Section - Only show if courses exist */}
      {!loadingCourses && featuredCourses.length > 0 && (
        <section className="py-16 bg-accardme-background">
          <div className="container mx-auto px-4">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-3xl font-bold text-gray-900">Featured Courses</h2>
              <Button 
                onClick={() => navigate('/courses')}
                variant="outline" 
                className="border-accardme-purple text-accardme-purple hover:bg-accardme-purple hover:text-white"
              >
                View All
              </Button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredCourses.map(course => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Testimonials Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4 animate-fade-in">What Our Students Say</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto animate-fade-in-up">
              Join thousands of students who have transformed their careers with our courses.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Testimonial 1 */}
            <div 
              className={`bg-accardme-background p-6 rounded-lg border border-gray-100 transform transition-all duration-300 hover:shadow-xl hover:-translate-y-2 cursor-pointer ${
                expandedCard === 0 ? 'scale-105 shadow-2xl' : ''
              } animate-fade-in-up`}
              onClick={() => setExpandedCard(expandedCard === 0 ? null : 0)}
            >
              <div className="flex items-center mb-4 space-x-1">
                {[...Array(5)].map((_, i) => (
                  <svg 
                    key={i}
                    xmlns="http://www.w3.org/2000/svg" 
                    width="20" 
                    height="20" 
                    viewBox="0 0 24 24" 
                    className="transform transition-transform duration-300 hover:scale-125"
                    fill="#5E17EB" 
                    stroke="#5E17EB" 
                    strokeWidth="1" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                  >
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                  </svg>
                ))}
              </div>
              <p className={`text-gray-600 mb-6 transition-all duration-300 ${
                expandedCard === 0 ? 'text-lg' : 'text-base'
              }`}>
                "The Ethical Hacking course was incredibly practical. I was able to apply what I learned immediately in my job. The hands-on labs and real-world scenarios made all the difference in my learning journey. Highly recommend!"
              </p>
              <div className="flex items-center group">
                <div className="h-10 w-10 rounded-full overflow-hidden bg-gray-300 transform transition-transform duration-300 group-hover:scale-110">
                  <img
                    src={t1}
                    alt="Rahul Sharma"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="ml-3">
                  <h4 className="font-semibold group-hover:text-accardme-purple transition-colors duration-300">Rahul Sharma</h4>
                  <p className="text-sm text-gray-500">Security Analyst</p>
                </div>
              </div>
            </div>
            
            {/* Testimonial 2 */}
            <div 
              className={`bg-accardme-background p-6 rounded-lg border border-gray-100 transform transition-all duration-300 hover:shadow-xl hover:-translate-y-2 cursor-pointer ${
                expandedCard === 1 ? 'scale-105 shadow-2xl' : ''
              } animate-fade-in-up animation-delay-200`}
              onClick={() => setExpandedCard(expandedCard === 1 ? null : 1)}
            >
              <div className="flex items-center mb-4 space-x-1">
                {[...Array(5)].map((_, i) => (
                  <svg 
                    key={i}
                    xmlns="http://www.w3.org/2000/svg" 
                    width="20" 
                    height="20" 
                    viewBox="0 0 24 24" 
                    className="transform transition-transform duration-300 hover:scale-125"
                    fill="#5E17EB" 
                    stroke="#5E17EB" 
                    strokeWidth="1" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                  >
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                  </svg>
                ))}
              </div>
              <p className={`text-gray-600 mb-6 transition-all duration-300 ${
                expandedCard === 1 ? 'text-lg' : 'text-base'
              }`}>
                "The instructors are experts in their fields and the live sessions were incredibly valuable. The interactive Q&A sessions helped me understand complex concepts. I'm now working my dream job thanks to BodhBox."
              </p>
              <div className="flex items-center group">
                <div className="h-10 w-10 rounded-full overflow-hidden bg-gray-300 transform transition-transform duration-300 group-hover:scale-110">
                  <img
                    src={t2}
                    alt="Priya Patel"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="ml-3">
                  <h4 className="font-semibold group-hover:text-accardme-purple transition-colors duration-300">Priya Patel</h4>
                  <p className="text-sm text-gray-500">Network Security Engineer</p>
                </div>
              </div>
            </div>
            
            {/* Testimonial 3 */}
            <div 
              className={`bg-accardme-background p-6 rounded-lg border border-gray-100 transform transition-all duration-300 hover:shadow-xl hover:-translate-y-2 cursor-pointer ${
                expandedCard === 2 ? 'scale-105 shadow-2xl' : ''
              } animate-fade-in-up animation-delay-400`}
              onClick={() => setExpandedCard(expandedCard === 2 ? null : 2)}
            >
              <div className="flex items-center mb-4 space-x-1">
                {[...Array(5)].map((_, i) => (
                  <svg 
                    key={i}
                    xmlns="http://www.w3.org/2000/svg" 
                    width="20" 
                    height="20" 
                    viewBox="0 0 24 24" 
                    className="transform transition-transform duration-300 hover:scale-125"
                    fill="#5E17EB" 
                    stroke="#5E17EB" 
                    strokeWidth="1" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                  >
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                  </svg>
                ))}
              </div>
              <p className={`text-gray-600 mb-6 transition-all duration-300 ${
                expandedCard === 2 ? 'text-lg' : 'text-base'
              }`}>
                "The AI assistant feature is a game-changer. It helped me understand complex concepts and guided me through difficult labs. The 24/7 support and community forums are fantastic. Worth every rupee!"
              </p>
              <div className="flex items-center group">
                <div className="h-10 w-10 rounded-full overflow-hidden bg-gray-300 transform transition-transform duration-300 group-hover:scale-110">
                  <img
                    src={t3}
                    alt="Vikram Singh"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="ml-3">
                  <h4 className="font-semibold group-hover:text-accardme-purple transition-colors duration-300">Vikram Singh</h4>
                  <p className="text-sm text-gray-500">Cybersecurity Student</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-accardme-purple text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Start Your Cybersecurity Journey?</h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Join thousands of students who are learning and growing with BodhBox's comprehensive courses.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button 
              onClick={() => navigate('/courses')}
              size="lg" 
              className="bg-white text-accardme-purple hover:bg-gray-100"
            >
              Browse Courses
            </Button>
            <Button 
              onClick={() => navigate('/signup')}
              size="lg" 
              variant="outline" 
              className="border-white text-black hover:bg-white hover:text-accardme-purple"
            >
              Sign Up Now
            </Button>
          </div>
        </div>
      </section>
    </MainLayout>
  );
};

export default Index;
