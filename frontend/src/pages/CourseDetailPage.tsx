import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { MainLayout } from "@/components/layouts/MainLayout";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import {
  Clock,
  Users,
  Star,
  Award,
  FileText,
  BookOpen
} from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { CartItem } from "@/types/payment";
import axios from "axios";

const CourseDetailPage = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const { addToCart, cart } = useCart();

  const [course, setCourse] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("overview");
  const [materials, setMaterials] = useState<any[]>([]);
  const [exams, setExams] = useState<any[]>([]);

  const getToken = () => localStorage.getItem('token');

  // Fetch course details (any course, not just enrolled)
  useEffect(() => {
    const fetchCourseDetails = async () => {
      setLoading(true);
      try {
        const token = getToken();
        const res = await axios.get('https://lms.threatexpert.cloud//api/student/courses', {
          headers: { Authorization: `Bearer ${token}` }
        });
        const allCourses = res.data.data?.courses || [];
        const found = allCourses.find((c: any) => c.id === courseId);
        setCourse(found || null);
      } catch (error) {
        setCourse(null);
        if (error.response?.status === 401) {
          navigate("/login");
        }
      } finally {
        setLoading(false);
      }
    };

    if (courseId) {
      fetchCourseDetails();
    }
  }, [courseId, navigate]);

  // Fetch materials for this course
  useEffect(() => {
    if (!courseId) return;
    const fetchMaterials = async () => {
      try {
        const token = getToken();
        const res = await axios.get(`https://lms.threatexpert.cloud//api/courses/${courseId}/materials`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setMaterials(res.data.data?.materials || []);
      } catch {
        setMaterials([]);
      }
    };
    fetchMaterials();
  }, [courseId]);

  // Fetch exams for this course
  useEffect(() => {
    if (!courseId) return;
    const fetchExams = async () => {
      try {
        const token = getToken();
        const res = await axios.get(`https://lms.threatexpert.cloud//api/courses/${courseId}/exams`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setExams(res.data.data?.exams || []);
      } catch {
        setExams([]);
      }
    };
    fetchExams();
  }, [courseId]);

  if (loading) {
    return (
      <MainLayout>
        <div className="container mx-auto px-4 py-16 text-center">
          <div className="animate-pulse">
            <div className="h-8 w-1/2 bg-gray-200 rounded mx-auto mb-4"></div>
            <div className="h-4 w-1/3 bg-gray-100 rounded mx-auto"></div>
          </div>
        </div>
      </MainLayout>
    );
  }

  if (!course) {
    return (
      <MainLayout>
        <div className="container mx-auto px-4 py-16 text-center">
          <h1 className="text-2xl font-bold mb-4">Course Not Found</h1>
          <Button onClick={() => navigate("/courses")}>Browse All Courses</Button>
        </div>
      </MainLayout>
    );
  }

  // Parse tags for display
  let tagsArr: string[] = [];
  if (course?.tags) {
    try {
      tagsArr = JSON.parse(
        typeof course.tags === 'string'
          ? course.tags.replace(/^"+|"+$/g, '')
          : course.tags
      );
    } catch {
      tagsArr = [];
    }
  }

  // Convert duration (assume 1 week = 7 days = 168 hours)
  const durationWeeks = course?.duration ;

  const formattedPrice = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(course.price);

  const isInCart = cart.items.some((item) => item.courseId === course.id);

  const handleAddToCart = () => {
    const cartItem: CartItem = {
      courseId: course.id,
      title: course.title,
      price: course.price,
      thumbnail: course.thumbnail,
      educatorName: course.creator?.name || "Unknown Instructor",
    };
    addToCart(cartItem);
  };

  return (
    <MainLayout>
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row gap-10">
          {/* Left: Course Details */}
          <div className="w-full md:w-2/3">
            {/* Course Banner */}
            <div className="mb-6">
              <img
                src={`https://lms.threatexpert.cloud//uploads/${course.thumbnail}`}
                alt={course.title}
                className="w-full h-56 object-cover rounded-xl shadow border mb-4"
              />
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                <div>
                  <h1 className="text-3xl font-bold mb-1 text-gray-900">{course.title}</h1>
                  <Badge className="capitalize">{course.level || "Beginner"}</Badge>
                </div>
                <div className="flex items-center gap-4 mt-2 md:mt-0">
                  <span className="text-xl font-bold text-purple-700">{formattedPrice}</span>
                  <Button
                    className="px-6 py-2 text-base font-semibold"
                    onClick={handleAddToCart}
                    disabled={isInCart}
                  >
                    {isInCart ? "Already in Cart" : "Add to Cart"}
                  </Button>
                </div>
              </div>
              <p className="text-gray-700 text-lg mt-3">{course.description}</p>
            </div>

            {/* Course Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="flex items-center gap-2 bg-gray-50 rounded-lg p-3">
                <Clock className="text-purple-600" size={20} />
                <div>
                  <p className="text-xs text-gray-500">Duration</p>
                  <p className="font-semibold text-gray-800">
                    {durationWeeks} {durationWeeks === 1 ? "week" : "weeks"}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 bg-gray-50 rounded-lg p-3">
                <Users className="text-purple-600" size={20} />
                <div>
                  <p className="text-xs text-gray-500">Enrolled</p>
                  <p className="font-semibold text-gray-800">{course.enrollmentCount} students</p>
                </div>
              </div>
              <div className="flex items-center gap-2 bg-gray-50 rounded-lg p-3">
                <Star className="text-purple-600" size={20} />
                <div>
                  <p className="text-xs text-gray-500">Rating</p>
                  <p className="font-semibold text-gray-800">4.5 / 5.0</p>
                </div>
              </div>
              <div className="flex items-center gap-2 bg-gray-50 rounded-lg p-3">
                <Award className="text-purple-600" size={20} />
                <div>
                  <p className="text-xs text-gray-500">Level</p>
                  <p className="font-semibold text-gray-800 capitalize">{course.level || "Beginner"}</p>
                </div>
              </div>
            </div>

            {/* Tabs Section */}
            <Tabs value={activeTab} onValueChange={setActiveTab} className="mt-8">
              <TabsList className="w-full justify-start border-b bg-gray-50 rounded-lg mb-4">
                <TabsTrigger value="overview" className="text-base">Overview</TabsTrigger>
                <TabsTrigger value="curriculum" className="text-base">Materials</TabsTrigger>
                <TabsTrigger value="exams" className="text-base">Exams</TabsTrigger>
                <TabsTrigger value="video" className="text-base">Sample Video</TabsTrigger>
                <TabsTrigger value="instructor" className="text-base">Instructor</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="mt-6">
                <h2 className="text-2xl font-semibold mb-4">About This Course</h2>
                <p className="mb-6 text-gray-700">{course.description}</p>
                {/* Tags */}
                {tagsArr.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-2">
                    <span className="text-xs text-gray-400 font-semibold">Tags:</span>
                    {tagsArr.map((tag, idx) => (
                      <span
                        key={idx}
                        className="inline-block bg-purple-100 text-purple-700 px-2 py-1 rounded-full text-xs font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </TabsContent>

              <TabsContent value="curriculum" className="mt-6">
                <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
                  <FileText className="w-6 h-6" /> Course Materials
                </h2>
                {materials.length === 0 ? (
                  <div className="bg-gray-50 rounded-lg p-6 text-center text-gray-500">
                    No materials added yet.
                  </div>
                ) : (
                  <ul className="space-y-2">
                    {materials.map((material, index) => (
                      <li key={index} className="p-4 border rounded-md flex items-center gap-3 bg-white hover:bg-gray-50 transition">
                        <FileText className="text-purple-500" />
                        <span className="font-medium text-gray-800">{material.title || "Untitled Material"}</span>
                        {material.downloadUrl || material.fileUrl ? (
                          <a
                            href={material.downloadUrl || material.fileUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="ml-auto text-blue-600 underline font-semibold"
                          >
                            Download
                          </a>
                        ) : null}
                      </li>
                    ))}
                  </ul>
                )}
              </TabsContent>

              <TabsContent value="exams" className="mt-6">
                <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
                  <BookOpen className="w-6 h-6" /> Exams
                </h2>
                {exams.length === 0 ? (
                  <div className="bg-gray-50 rounded-lg p-6 text-center text-gray-500">
                    No exams available for this course.
                  </div>
                ) : (
                  <ul className="space-y-2">
                    {exams.map((exam, index) => (
                      <li key={index} className="p-4 border rounded-md flex flex-col gap-1 bg-white hover:bg-gray-50 transition">
                        <span className="font-medium text-gray-800">{exam.title || "Untitled Exam"}</span>
                        <span className="text-sm text-gray-600">{exam.description}</span>
                        <span className="text-xs text-gray-500">Date: {exam.date ? new Date(exam.date).toLocaleString() : "N/A"}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </TabsContent>

              <TabsContent value="video" className="mt-6">
                <h2 className="text-2xl font-semibold mb-4 text-purple-700">Sample Video</h2>
                {course.videoLink ? (
                  <div className="relative aspect-video rounded-2xl overflow-hidden border-2 border-purple-200 shadow-lg bg-black max-w-2xl mx-auto">
                    <iframe
                      width="100%"
                      height="100%"
                      src={
                        course.videoLink.includes('youtube.com') || course.videoLink.includes('youtu.be')
                          ? `https://www.youtube.com/embed/${
                              course.videoLink.split('v=')[1]?.split('&')[0] ||
                              course.videoLink.split('/').pop()
                            }`
                          : course.videoLink
                      }
                      title="Sample Video"
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full rounded-2xl"
                      style={{
                        minHeight: 240,
                        background: "#000",
                        border: "none",
                      }}
                    ></iframe>
                  </div>
                ) : (
                  <div className="text-gray-500 text-center">No sample video available for this course.</div>
                )}
              </TabsContent>

              <TabsContent value="instructor" className="mt-6">
                <h2 className="text-2xl font-semibold mb-4">Instructor Info</h2>
                {course?.creator ? (
                  <div className="bg-white rounded-lg shadow p-6 border border-gray-100 flex flex-col gap-2">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">{course.creator.name}</h3>
                      <p className="text-gray-600">{course.creator.email}</p>
                    </div>
                  </div>
                ) : (
                  <div className="bg-gray-50 rounded-lg p-6 text-center text-gray-500">
                    No instructor details available.
                  </div>
                )}
              </TabsContent>
            </Tabs>
          </div>

          {/* Right section: Purchase */}
          <div className="w-full md:w-1/3 space-y-6">
            <div className="border p-6 rounded-xl bg-white shadow flex flex-col items-center">
              <img
                src={`https://lms.threatexpert.cloud//uploads/${course.thumbnail}`}
                alt={course.title}
                className="w-32 h-32 object-cover rounded-lg border mb-4"
              />
              <p className="text-2xl font-bold mb-2 text-purple-700">{formattedPrice}</p>
              <Button
                className="w-full text-base font-semibold"
                onClick={handleAddToCart}
                disabled={isInCart}
              >
                {isInCart ? "Already in Cart" : "Add to Cart"}
              </Button>
            </div>
            <div className="bg-purple-50 border border-purple-100 rounded-xl p-4 text-purple-800 text-center">
              <p className="font-semibold">Need help?</p>
              <p className="text-sm">Contact support for any course-related queries.</p>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default CourseDetailPage;