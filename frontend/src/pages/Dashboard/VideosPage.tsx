
import React, { useState } from 'react';
import { DashboardLayout } from '@/components/layouts/DashboardLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, Play, Clock, CheckCircle, Video, BookOpen } from 'lucide-react';
import { Progress } from '@/components/ui/progress';

// Mock data for course videos
const courseVideos = [
  {
    id: 'video-001',
    title: 'Introduction to Network Security',
    duration: '32:45',
    thumbnail: 'https://ui-avatars.com/api/?name=Network+Security&background=5E17EB&color=fff&size=220&font-size=0.33',
    courseId: 'course-001',
    courseName: 'Introduction to Cybersecurity',
    watched: true,
    progress: 100,
    lastWatched: '2025-04-28T14:30:00Z'
  },
  {
    id: 'video-002',
    title: 'Understanding Firewalls and Intrusion Detection',
    duration: '45:12',
    thumbnail: 'https://ui-avatars.com/api/?name=Firewalls&background=5E17EB&color=fff&size=220&font-size=0.33',
    courseId: 'course-001',
    courseName: 'Introduction to Cybersecurity',
    watched: true,
    progress: 100,
    lastWatched: '2025-04-29T10:15:00Z'
  },
  {
    id: 'video-003',
    title: 'Secure Communication Protocols',
    duration: '38:20',
    thumbnail: 'https://ui-avatars.com/api/?name=Secure+Protocols&background=5E17EB&color=fff&size=220&font-size=0.33',
    courseId: 'course-001',
    courseName: 'Introduction to Cybersecurity',
    watched: true,
    progress: 78,
    lastWatched: '2025-05-01T09:40:00Z'
  },
  {
    id: 'video-004',
    title: 'Fundamentals of Information Security',
    duration: '41:05',
    thumbnail: 'https://ui-avatars.com/api/?name=Info+Security&background=5E17EB&color=fff&size=220&font-size=0.33',
    courseId: 'course-001',
    courseName: 'Introduction to Cybersecurity',
    watched: false,
    progress: 0,
    lastWatched: null
  },
  {
    id: 'video-005',
    title: 'Basic Penetration Testing Techniques',
    duration: '54:30',
    thumbnail: 'https://ui-avatars.com/api/?name=Pen+Testing&background=5E17EB&color=fff&size=220&font-size=0.33',
    courseId: 'course-002',
    courseName: 'Advanced Penetration Testing',
    watched: false,
    progress: 0,
    lastWatched: null
  }
];

const VideosPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCourse, setSelectedCourse] = useState<string | null>(null);
  
  // Get unique courses
  const courses = Array.from(
    new Set(courseVideos.map(video => video.courseId))
  ).map(courseId => {
    const video = courseVideos.find(v => v.courseId === courseId);
    return {
      id: courseId,
      name: video ? video.courseName : ''
    };
  });
  
  // Filter videos based on search and course filter
  const filteredVideos = courseVideos.filter(video => {
    const matchesSearch = video.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCourse = !selectedCourse || video.courseId === selectedCourse;
    
    return matchesSearch && matchesCourse;
  });
  
  // Calculate course progress
  const calculateCourseProgress = (courseId: string) => {
    const courseVids = courseVideos.filter(video => video.courseId === courseId);
    const totalProgress = courseVids.reduce((sum, video) => sum + video.progress, 0);
    return Math.round(totalProgress / courseVids.length);
  };

  // Format date
  const formatDate = (dateString: string | null) => {
    if (!dateString) return 'Never';
    
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };
  
  // Handle play video
  const handlePlayVideo = (videoId: string) => {
    console.log(`Playing video with ID: ${videoId}`);
    // In a real app, this would navigate to a video player page or open a modal
  };

  return (
    <DashboardLayout>
      <div>
        <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-bold">Course Videos</h1>
            <p className="text-gray-600">Watch video lectures from your enrolled courses</p>
          </div>
          <div className="flex gap-4">
            <div className="relative w-full md:w-64">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search videos..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>
            <select
              value={selectedCourse || ''}
              onChange={(e) => setSelectedCourse(e.target.value || null)}
              className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-accardme-purple focus:border-transparent"
            >
              <option value="">All Courses</option>
              {courses.map(course => (
                <option key={course.id} value={course.id}>
                  {course.name}
                </option>
              ))}
            </select>
          </div>
        </div>
        
        {/* Course progress cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {courses.map(course => (
            <div
              key={course.id}
              className="bg-white rounded-lg shadow-sm p-5 border border-gray-100"
            >
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="font-semibold">{course.name}</h3>
                  <p className="text-sm text-gray-500">
                    {courseVideos.filter(v => v.courseId === course.id).length} videos
                  </p>
                </div>
                <div className="p-2 bg-accardme-purple-lighter rounded-md">
                  <BookOpen className="h-5 w-5 text-accardme-purple" />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between items-center text-sm">
                  <span>Progress</span>
                  <span className="font-medium">{calculateCourseProgress(course.id)}%</span>
                </div>
                <Progress value={calculateCourseProgress(course.id)} className="h-2" />
              </div>
              <div className="mt-4 pt-4 border-t border-gray-100 flex justify-between">
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="text-xs"
                  onClick={() => setSelectedCourse(course.id)}
                >
                  View Videos
                </Button>
                <Button 
                  size="sm" 
                  className="text-xs"
                  onClick={() => window.location.href = `/courses/${course.id}`}
                >
                  Continue Learning
                </Button>
              </div>
            </div>
          ))}
        </div>
        
        {/* Videos list */}
        {filteredVideos.length > 0 ? (
          <div className="space-y-4">
            {filteredVideos.map(video => (
              <div
                key={video.id}
                className="bg-white rounded-lg shadow-sm overflow-hidden border border-gray-100"
              >
                <div className="flex flex-col md:flex-row">
                  {/* Video thumbnail */}
                  <div className="relative md:w-64 h-40 md:h-auto">
                    <img
                      src={video.thumbnail}
                      alt={video.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                      <button 
                        onClick={() => handlePlayVideo(video.id)}
                        className="p-3 bg-white rounded-full hover:bg-gray-100 transition-colors"
                      >
                        <Play className="h-6 w-6 text-accardme-purple" />
                      </button>
                    </div>
                    {video.watched && (
                      <div className="absolute top-2 right-2 bg-green-500 text-white rounded-full p-1">
                        <CheckCircle className="h-4 w-4" />
                      </div>
                    )}
                  </div>
                  
                  {/* Video info */}
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-semibold mb-1">{video.title}</h3>
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-gray-500 mb-3">
                        <span className="flex items-center gap-1">
                          <Video className="h-3 w-3" /> 
                          {video.courseName}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" /> 
                          {video.duration}
                        </span>
                        <span>
                          Last watched: {formatDate(video.lastWatched)}
                        </span>
                      </div>
                      
                      {/* Progress bar */}
                      {video.progress > 0 && (
                        <div className="space-y-1">
                          <div className="flex justify-between items-center text-xs">
                            <span>Progress</span>
                            <span>{video.progress}%</span>
                          </div>
                          <Progress value={video.progress} className="h-1.5" />
                        </div>
                      )}
                    </div>
                    
                    <div className="mt-4 flex justify-end">
                      <Button 
                        onClick={() => handlePlayVideo(video.id)}
                        className="flex items-center gap-2"
                      >
                        {video.progress > 0 && video.progress < 100 
                          ? 'Continue Watching' 
                          : video.watched ? 'Rewatch' : 'Start Watching'}
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center bg-white rounded-lg shadow-sm p-12 border border-gray-100">
            <Video className="h-12 w-12 mx-auto text-gray-400 mb-4" />
            <h3 className="text-xl font-semibold mb-2">No Videos Found</h3>
            <p className="text-gray-600 mb-4">
              {searchQuery || selectedCourse
                ? "No videos match your search criteria. Try different keywords or filters."
                : "You don't have any course videos yet. Enroll in courses to access video lectures."}
            </p>
            <div className="flex justify-center gap-4">
              {(searchQuery || selectedCourse) && (
                <Button 
                  variant="outline" 
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCourse(null);
                  }}
                >
                  Clear Filters
                </Button>
              )}
              {!searchQuery && !selectedCourse && (
                <Button onClick={() => window.location.href = '/courses'}>
                  Browse Courses
                </Button>
              )}
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default VideosPage;
