import React, { useState, useEffect } from 'react';
import { DashboardLayout } from '@/components/layouts/DashboardLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { FileText, Download, Search, Clock } from 'lucide-react';
import { toast } from '@/components/ui/sonner';

const MaterialsPage = () => {
  const [enrolledCourses, setEnrolledCourses] = useState<any[]>([]);
  const [courses, setCourses] = useState<{ id: string; title: string }[]>([]);
  const [selectedCourseId, setSelectedCourseId] = useState<string>('');
  const [materials, setMaterials] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loadingCourses, setLoadingCourses] = useState(false);
  const [loadingMaterials, setLoadingMaterials] = useState(false);

  // Fetch enrolled courses on mount
  useEffect(() => {
    const fetchCourses = async () => {
      setLoadingCourses(true);
      try {
        const token = localStorage.getItem('token');
        const res = await fetch('https://lms.threatexpert.cloud//api/student/enrolled-courses', {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        setEnrolledCourses(data.data?.enrolledCourses || []);
        const courseList = (data.data?.enrolledCourses || []).map((enroll: any) => ({
          id: enroll.course.id,
          title: enroll.course.title,
        }));
        setCourses(courseList);
        if (courseList.length) setSelectedCourseId(courseList[0].id);
      } catch {
        setCourses([]);
        setEnrolledCourses([]);
      } finally {
        setLoadingCourses(false);
      }
    };
    fetchCourses();
  }, []);

  // Fetch materials for selected course
  useEffect(() => {
    if (!selectedCourseId) {
      setMaterials([]);
      return;
    }
    const fetchMaterials = async () => {
      setLoadingMaterials(true);
      try {
        const token = localStorage.getItem('token');
        const res = await fetch(`https://lms.threatexpert.cloud//api/student/courses/${selectedCourseId}/materials`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        setMaterials(data.data?.materials || []);
      } catch {
        setMaterials([]);
      } finally {
        setLoadingMaterials(false);
      }
    };
    fetchMaterials();
  }, [selectedCourseId]);

  // Filter materials based on search query
  const filteredMaterials = materials.filter(material =>
    material.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    material.description?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Format date
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  // Handle file download
  const handleDownload = (material: any) => {
    const filePath = material.filePath; // <-- use filePath from API response
    if (!filePath) {
      toast.error('No file URL found');
      return;
    }
    // Open the file in a new tab (different page), do not trigger download
    window.open(`https://lms.threatexpert.cloud//${filePath.replace(/^\/+/, '')}`, '_blank');
  };

  return (
    <DashboardLayout>
      <div>
        <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-bold">Course Materials</h1>
            <p className="text-gray-600">Access and download your course materials</p>
          </div>
          <div className="relative w-full md:w-64">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Search materials..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
          </div>
        </div>

        {/* Course Selector */}
        <div className="mb-6">
          <label className="text-base font-semibold mb-2 block">Select Course</label>
          <Select
            value={selectedCourseId}
            onValueChange={setSelectedCourseId}
            disabled={loadingCourses || courses.length === 0}
          >
            <SelectTrigger className="w-full md:w-96 h-12 text-lg border-gray-300">
              <SelectValue>
                {loadingCourses
                  ? "Loading..."
                  : courses.find(c => c.id === selectedCourseId)?.title || "Select a course"}
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              {courses.map(course => (
                <SelectItem key={course.id} value={course.id} className="text-base">
                  {course.title}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="mb-6">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <Download className="h-5 w-5" />
            Downloadable Materials
          </h2>
          {loadingMaterials ? (
            <div className="text-center text-gray-500 py-12">Loading materials...</div>
          ) : filteredMaterials.length > 0 ? (
            <div className="space-y-4">
              {filteredMaterials.map(material => (
                <div
                  key={material.id}
                  className="bg-white rounded-lg shadow-sm p-5 border border-gray-100 flex flex-col md:flex-row justify-between"
                >
                  <div className="flex gap-4 mb-4 md:mb-0">
                    <div className="p-3 bg-gray-100 rounded-lg flex items-center justify-center">
                      <FileText className="h-6 w-6 text-gray-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">{material.title}</h3>
                      <p className="text-sm text-gray-600 mb-2">{material.description}</p>
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-gray-500">
                        <span>Type: {material.fileType?.toUpperCase()}</span>
                        <span>Size: {material.fileSize}</span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          Added: {formatDate(material.createdAt)}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <Button
                      variant="outline"
                      onClick={() => handleDownload(material)}
                      className="flex items-center gap-2"
                    >
                      <Download className="h-4 w-4" />
                      <span>Download</span>
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center bg-white rounded-lg shadow-sm p-12 border border-gray-100">
              <FileText className="h-12 w-12 mx-auto text-gray-400 mb-4" />
              <h3 className="text-xl font-semibold mb-2">No Materials Found</h3>
              <p className="text-gray-600 mb-4">
                {searchQuery
                  ? "No materials match your search criteria. Try different keywords."
                  : "You don't have any downloadable materials yet for this course."}
              </p>
              {searchQuery && (
                <Button variant="outline" onClick={() => setSearchQuery('')}>
                  Clear Search
                </Button>
              )}
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default MaterialsPage;
