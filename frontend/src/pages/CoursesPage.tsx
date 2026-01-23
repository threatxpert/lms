import { useState, useEffect } from 'react';
import { MainLayout } from '@/components/layouts/MainLayout';
import { CourseCard } from '@/components/shared/CourseCard';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search } from 'lucide-react';

const CoursesPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLevel, setSelectedLevel] = useState<string | null>(null);
  const [selectedTopics, setSelectedTopics] = useState<string[]>([]);
  const [courses, setCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch courses from backend
  useEffect(() => {
    const fetchCourses = async () => {
      setLoading(true);
      try {
        const token = localStorage.getItem('token');
        const res = await fetch('https://lms.threatexpert.cloud//api/student/courses', {
          headers: { Authorization: `Bearer ${token}` }
        });
        const data = await res.json();
        setCourses(data.data?.courses || []);
      } catch {
        setCourses([]);
      } finally {
        setLoading(false);
      }
    };
    fetchCourses();
  }, []);

  // Get unique topics from all courses (if topics exist)
  const allTopics = Array.from(
    new Set(
      courses.flatMap((course: any) => course.topics || [])
    )
  ).sort();

  // Filter courses based on search query, level, and topics
  const filteredCourses = courses.filter((course: any) => {
    // Filter by search query
    const matchesSearch = 
      course.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.description?.toLowerCase().includes(searchQuery.toLowerCase());
    
    // Filter by level
    const matchesLevel = !selectedLevel || selectedLevel === "all" || course.level === selectedLevel;
    
    // Filter by selected topics
    const matchesTopics = 
      selectedTopics.length === 0 || 
      (course.topics || []).some((topic: string) => selectedTopics.includes(topic));
    
    return matchesSearch && matchesLevel && matchesTopics;
  });

  const handleTopicToggle = (topic: string) => {
    if (selectedTopics.includes(topic)) {
      setSelectedTopics(selectedTopics.filter(t => t !== topic));
    } else {
      setSelectedTopics([...selectedTopics, topic]);
    }
  };

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedLevel(null);
    setSelectedTopics([]);
  };

  return (
    <MainLayout>
      <div className="container mx-auto px-4 py-10">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Explore Our Courses</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Browse our comprehensive selection of cybersecurity courses designed to help you build skills and advance your career.
          </p>
        </div>
        
        {/* Search Bar */}
        <div className="mb-8">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <Input
              type="text"
              placeholder="Search courses..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 py-6"
            />
          </div>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm p-6 sticky top-20">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold">Filters</h3>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={clearFilters}
                  className="text-accardme-purple hover:text-accardme-purple-dark"
                >
                  Clear All
                </Button>
              </div>
              
              {/* Level Filter */}
              <div className="mb-6">
                <label className="block text-sm font-medium mb-2">Level</label>
                <Select value={selectedLevel || undefined} onValueChange={setSelectedLevel}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="All Levels" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Levels</SelectItem>
                    <SelectItem value="beginner">Beginner</SelectItem>
                    <SelectItem value="intermediate">Intermediate</SelectItem>
                    <SelectItem value="advanced">Advanced</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              {/* Topics Filter */}
              <div>
                <label className="block text-sm font-medium mb-2">Topics</label>
                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {allTopics.map(topic => (
                    <div key={topic} className="flex items-center">
                      <Checkbox 
                        id={`topic-${topic}`}
                        checked={selectedTopics.includes(topic)}
                        onCheckedChange={() => handleTopicToggle(topic)}
                      />
                      <label 
                        htmlFor={`topic-${topic}`}
                        className="ml-2 text-sm text-gray-700 cursor-pointer"
                      >
                        {topic}
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          
          {/* Courses Grid */}
          <div className="lg:col-span-3">
            {loading ? (
              <div className="text-center py-12 text-gray-500">Loading courses...</div>
            ) : filteredCourses.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
                {filteredCourses.map((course: any) => (
                  <CourseCard key={course.id} course={course} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <h3 className="text-xl font-semibold mb-2">No courses found</h3>
                <p className="text-gray-600 mb-4">Try adjusting your filters or search query</p>
                <Button onClick={clearFilters}>Clear Filters</Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default CoursesPage;
