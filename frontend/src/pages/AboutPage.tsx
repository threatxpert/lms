
// import React from 'react';
// import { MainLayout } from '@/components/layouts/MainLayout';

// const AboutPage = () => {
//   return (
//     <MainLayout>
//       <div className="container mx-auto px-4 py-12 max-w-6xl">
//         <div className="text-center mb-12">
//           <h1 className="text-4xl font-bold text-gray-900 mb-4">About BodhBox</h1>
//           <p className="text-lg text-gray-600">Leading the way in cybersecurity education and professional development</p>
//         </div>
        
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
//           <div className="space-y-6">
//             <h2 className="text-2xl font-semibold text-gray-800">Our Mission</h2>
//             <p className="text-lg text-gray-700 font-medium leading-relaxed mb-4">
//   <span className="text-purple-700 font-semibold">At BodhBox</span>, we're on a mission to <span className="text-black font-bold">democratize cybersecurity education</span>. We strive to empower individuals and organizations with the <span className="text-black font-semibold">skills and knowledge</span> needed to defend their digital worlds in today’s evolving threat landscape.
// </p>
// <p className="text-lg text-gray-700 font-medium leading-relaxed">
//   We believe <span className="text-black font-bold">cybersecurity should be accessible to all</span>—regardless of background or experience. Our <span className="text-purple-600 font-semibold">comprehensive, step-by-step curriculum</span> guides learners from foundational principles to expert-level techniques.
// </p>

//           </div>
//           <div className="bg-accardme-purple-lighter rounded-lg p-8 shadow-sm">
//             <h3 className="text-xl font-semibold mb-4 text-accardme-purple">Why Choose BodhBox?</h3>
//             <ul className="space-y-3">
//               <li className="flex items-start">
//                 <div className="mr-3 mt-1 bg-accardme-purple rounded-full p-1">
//                   <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//                     <polyline points="20 6 9 17 4 12"></polyline>
//                   </svg>
//                 </div>
//                 <span>Industry-experienced instructors with proven expertise</span>
//               </li>
//               <li className="flex items-start">
//                 <div className="mr-3 mt-1 bg-accardme-purple rounded-full p-1">
//                   <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//                     <polyline points="20 6 9 17 4 12"></polyline>
//                   </svg>
//                 </div>
//                 <span>Practical, hands-on learning with real-world scenarios</span>
//               </li>
//               <li className="flex items-start">
//                 <div className="mr-3 mt-1 bg-accardme-purple rounded-full p-1">
//                   <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//                     <polyline points="20 6 9 17 4 12"></polyline>
//                   </svg>
//                 </div>
//                 <span>Industry-recognized certifications and credentials</span>
//               </li>
//               <li className="flex items-start">
//                 <div className="mr-3 mt-1 bg-accardme-purple rounded-full p-1">
//                   <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//                     <polyline points="20 6 9 17 4 12"></polyline>
//                   </svg>
//                 </div>
//                 <span>Flexible learning paths tailored to your career goals</span>
//               </li>
//               <li className="flex items-start">
//                 <div className="mr-3 mt-1 bg-accardme-purple rounded-full p-1">
//                   <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//                     <polyline points="20 6 9 17 4 12"></polyline>
//                   </svg>
//                 </div>
//                 <span>Continuous updates to reflect the evolving threat landscape</span>
//               </li>
//             </ul>
//           </div>
//         </div>
        
//         <div className="mb-16">
//           <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">Our Team</h2>
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//             <div className="bg-white p-6 rounded-lg shadow-sm text-center">
//               <div className="w-24 h-24 rounded-full bg-gray-300 mx-auto mb-4 overflow-hidden">
//                 <img
//                   src="https://ui-avatars.com/api/?name=L+D&background=5E17EB&color=fff"
//                   alt="John Smith"
//                   className="w-full h-full object-cover"
//                 />
//               </div>
//               <h3 className="text-xl font-semibold">Mr Lunkaran Dadhich</h3>
//               <p className="text-accardme-purple">Co-Founder</p>
//               <p className="mt-3 text-sm text-gray-600">
//               Cybersecurity expert specializing in penetration testing and vulnerability assessment.
//               </p>
//             </div>
//             <div className="bg-white p-6 rounded-lg shadow-sm text-center">
//               <div className="w-24 h-24 rounded-full bg-gray-300 mx-auto mb-4 overflow-hidden">
//                 <img
//                   src="https://ui-avatars.com/api/?name=N+D&background=5E17EB&color=fff"
//                   alt="Sarah Johnson"
//                   className="w-full h-full object-cover"
//                 />
//               </div>
//               <h3 className="text-xl font-semibold">Niranjan Dadhich</h3>
//               <p className="text-accardme-purple">Founder</p>
//               <p className="mt-3 text-sm text-gray-600">
//               Cybersecurity expert specializing in ethical hacking, digital forensics, and enterprise security.
//               </p>
//             </div>
//             <div className="bg-white p-6 rounded-lg shadow-sm text-center">
//               <div className="w-24 h-24 rounded-full bg-gray-300 mx-auto mb-4 overflow-hidden">
//                 <img
//                   src="https://ui-avatars.com/api/?name=S+S&background=5E17EB&color=fff"
//                   alt="Michael Chen"
//                   className="w-full h-full object-cover"
//                 />
//               </div>
//               <h3 className="text-xl font-semibold">Shubham Sharma</h3>
//               <p className="text-accardme-purple">Co-Founder</p>
//               <p className="mt-3 text-sm text-gray-600">
//               Leading global cybersecurity initiatives and international sales.
//               </p>
//             </div>
//           </div>
//         </div>
        
//         <div className="bg-gray-50 p-8 rounded-xl shadow-sm">
//           <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">Our Values</h2>
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
//           <div className="bg-white p-5 rounded-lg">
//   <h3 className="font-semibold text-lg mb-2">Excellence</h3>
//   <img
//     src="https://ibrain.univ-tours.fr/medias/photo/excellence4_1720511725002-gif?ID_FICHE=542143" // replace with a better match if needed
//     alt="Excellence"
//     className="w-full h-40 object-cover rounded-md"
//   />
// </div>

// <div className="bg-white p-5 rounded-lg">
//   <h3 className="font-semibold text-lg mb-2">Integrity</h3>
//   <img
//     src="https://cdn-icons-gif.flaticon.com/18561/18561139.gif" // sample for honesty
//     alt="Integrity"
//     className="w-full h-40 object-cover rounded-md"
//   />
// </div>

// <div className="bg-white p-5 rounded-lg">
//   <h3 className="font-semibold text-lg mb-2">Innovation</h3>
//   <img
//     src="https://cdn.dribbble.com/userupload/23590371/file/original-6d299091583e6e99de0efbb8d0e4fca4.gif" // sample for innovation
//     alt="Innovation"
//     className="w-full h-40 object-cover rounded-md"
//   />
// </div>

// <div className="bg-white p-5 rounded-lg">
//   <h3 className="font-semibold text-lg mb-2">Accessibility</h3>
//   <img
//     src="https://miro.medium.com/v2/resize:fit:1400/1*2_aqdlyDl8jy7rwn06ELiA.gif" // sample for accessibility or inclusivity
//     alt="Accessibility"
//     className="w-full h-40 object-cover rounded-md"
//   />
// </div>

//           </div>
//         </div>
//       </div>
//     </MainLayout>
//   );
// };

// export default AboutPage;

import React from 'react';
import { MainLayout } from '@/components/layouts/MainLayout';

const AboutPage = () => {
  return (
    <MainLayout>
      <div className="container mx-auto px-4 py-12 max-w-6xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">About BodhBox</h1>
          <p className="text-lg text-gray-600">Leading the way in cybersecurity education and professional development</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
          <div className="space-y-6">
            <h2 className="text-2xl font-semibold text-gray-800">Our Mission</h2>
            <p className="text-lg text-gray-700 font-medium leading-relaxed mb-4">
  <span className="text-purple-700 font-semibold">At BodhBox</span>, we're on a mission to <span className="text-black font-bold">democratize cybersecurity education</span>. We strive to empower individuals and organizations with the <span className="text-black font-semibold">skills and knowledge</span> needed to defend their digital worlds in today's evolving threat landscape.
</p>
<p className="text-lg text-gray-700 font-medium leading-relaxed">
  We believe <span className="text-black font-bold">cybersecurity should be accessible to all</span>—regardless of background or experience. Our <span className="text-purple-600 font-semibold">comprehensive, step-by-step curriculum</span> guides learners from foundational principles to expert-level techniques.
</p>

          </div>
          <div className="bg-accardme-purple-lighter rounded-lg p-8 shadow-sm">
            <h3 className="text-xl font-semibold mb-4 text-accardme-purple">Why Choose BodhBox?</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <div className="mr-3 mt-1 bg-accardme-purple rounded-full p-1">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                </div>
                <span>Industry-experienced instructors with proven expertise</span>
              </li>
              <li className="flex items-start">
                <div className="mr-3 mt-1 bg-accardme-purple rounded-full p-1">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                </div>
                <span>Practical, hands-on learning with real-world scenarios</span>
              </li>
              <li className="flex items-start">
                <div className="mr-3 mt-1 bg-accardme-purple rounded-full p-1">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                </div>
                <span>Industry-recognized certifications and credentials</span>
              </li>
              <li className="flex items-start">
                <div className="mr-3 mt-1 bg-accardme-purple rounded-full p-1">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                </div>
                <span>Flexible learning paths tailored to your career goals</span>
              </li>
              <li className="flex items-start">
                <div className="mr-3 mt-1 bg-accardme-purple rounded-full p-1">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                </div>
                <span>Continuous updates to reflect the evolving threat landscape</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="bg-gray-50 p-8 rounded-xl shadow-sm">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white p-5 rounded-lg">
  <h3 className="font-semibold text-lg mb-2">Excellence</h3>
  <img
    src="https://ibrain.univ-tours.fr/medias/photo/excellence4_1720511725002-gif?ID_FICHE=542143"
    alt="Excellence"
    className="w-full h-40 object-cover rounded-md"
  />
</div>

<div className="bg-white p-5 rounded-lg">
  <h3 className="font-semibold text-lg mb-2">Integrity</h3>
  <img
    src="https://cdn-icons-gif.flaticon.com/18561/18561139.gif"
    alt="Integrity"
    className="w-full h-40 object-cover rounded-md"
  />
</div>

<div className="bg-white p-5 rounded-lg">
  <h3 className="font-semibold text-lg mb-2">Innovation</h3>
  <img
    src="https://cdn.dribbble.com/userupload/23590371/file/original-6d299091583e6e99de0efbb8d0e4fca4.gif"
    alt="Innovation"
    className="w-full h-40 object-cover rounded-md"
  />
</div>

<div className="bg-white p-5 rounded-lg">
  <h3 className="font-semibold text-lg mb-2">Accessibility</h3>
  <img
    src="https://miro.medium.com/v2/resize:fit:1400/1*2_aqdlyDl8jy7rwn06ELiA.gif"
    alt="Accessibility"
    className="w-full h-40 object-cover rounded-md"
  />
</div>

          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default AboutPage;

