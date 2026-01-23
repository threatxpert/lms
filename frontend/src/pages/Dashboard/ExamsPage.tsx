import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';

import {
  Calendar,
  CheckCircle,
  FileText,
  Clock,
  AlertCircle,
  XCircle,
  Award,
  ChevronRight,
  ChevronLeft,
  Avatar,
  AvatarImage,
  AvatarFallback,
  ShoppingCart,
  LogOut,
} from 'lucide-react';
import { DashboardLayout } from '@/components/layouts/DashboardLayout';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { toast } from '@/components/ui/sonner';

/**
 * -----------------------------------------------------------------------------
 * Types inferred from backend response
 * -----------------------------------------------------------------------------
 */
interface ExamAttempt {
  id: string;
  userId: string;
  obtainedMarks: number | null;
  createdAt: string; // ISO
  updatedAt: string;
  completedDate?: string; // ISO, if backend provides
  status?: 'completed' | 'in_progress' | string; // Added status property
}

interface BackendExam {
  id: string;
  title: string;
  courseId: string;
  scheduledDate: string; // ISO
  duration: number; // minutes
  totalMarks: number;
  passMarks: number;
  status: string; // approved, draft, etc.
  createdAt: string;
  updatedAt: string;
  ExamAttempts?: ExamAttempt[];
}

/**
 * UI‑friendly exam shapes
 */
interface UpcomingExam extends BackendExam {}

interface CompletedExam extends BackendExam {
  attempt: ExamAttempt;
  obtainedMarks: number;
  resultStatus: 'passed' | 'failed';
}

/**
 * -----------------------------------------------------------------------------
 * Helpers
 * -----------------------------------------------------------------------------
 */
const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
};

const formatTime = (dateString: string) => {
  const date = new Date(dateString);
  return date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  });
};

const calculateDaysRemaining = (examDate: string) => {
  const today = new Date();
  const examDay = new Date(examDate);
  const diffTime = examDay.getTime() - today.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
};

/**
 * -----------------------------------------------------------------------------
 * Component
 * -----------------------------------------------------------------------------
 */
const ExamsPage: React.FC = () => {
  const { courseId } = useParams<{ courseId: string }>();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'upcoming' | 'completed' | 'practice'>('upcoming');
  const [exams, setExams] = useState<BackendExam[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [enrolledCourses, setEnrolledCourses] = useState<any[]>([]);
  const [selectedCourseId, setSelectedCourseId] = useState<string | null>(null);
  const [courseExams, setCourseExams] = useState<BackendExam[]>([]);
  const [loadingExams, setLoadingExams] = useState(false);
  const [startedExam, setStartedExam] = useState<null | {
    attempt: any;
    exam: any;
    questions: any[];
  }>(null);
  const [submittedResult, setSubmittedResult] = useState<any | null>(null);
  const [answers, setAnswers] = useState<{ [questionId: string]: string }>({});
  const [inProgressExamIds, setInProgressExamIds] = useState<string[]>([]);
  const [expandedExamId, setExpandedExamId] = useState<string | null>(null);

  /** Fetch exams from backend */
  const fetchExams = useCallback(async () => {
    if (!courseId) return;
    try {
      setLoading(true);
      setError(null);
      const token = localStorage.getItem('token');
      const res = await fetch(`https://lms.threatexpert.cloud//api/student/courses/${courseId}/exams`, {
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.message || 'Failed to fetch exams');
      }
      const body = await res.json();
      setExams(body.data?.exams ?? []);
    } catch (err: any) {
      toast.error(err.message);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [courseId]);

  useEffect(() => {
    fetchExams();
  }, [fetchExams]);

  /** Categorise exams */
  const { upcomingExams, completedExams } = useMemo(() => {
    const upcoming: UpcomingExam[] = [];
    const completed: CompletedExam[] = [];
    const now = new Date();

    exams.forEach((exam) => {
      const attempt = exam.ExamAttempts?.[0];
      if (attempt && attempt.obtainedMarks !== null) {
        const passed = attempt.obtainedMarks >= exam.passMarks;
        completed.push({
          ...exam,
          attempt,
          obtainedMarks: attempt.obtainedMarks,
          resultStatus: passed ? 'passed' : 'failed',
        });
      } else {
        const examDate = new Date(exam.scheduledDate);
        if (examDate >= now) {
          upcoming.push(exam);
        }
      }
    });

    return { upcomingExams: upcoming, completedExams: completed };
  }, [exams]);

  /** Handlers */
  const startExam = (examId: string) => {
    navigate(`/student/exams/${examId}/start`);
    // TODO: navigate to exam interface
  };

  const handleStartExam = async (examId: string) => {
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`https://lms.threatexpert.cloud//api/student/exams/${examId}/start`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await res.json();
      if (!res.ok && data.success) {
        toast.success('Exam started!');
        navigate(`/student/exams/${examId}/take`);
      } else {
        toast.error(data.message || 'Failed to start exam');
      }
    } catch {
      toast.error('Failed to start exam');
    }
  };

  const handleSubmitExam = async (examId: string, answers: any) => {
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`https://lms.threatexpert.cloud//api/student/exams/${examId}/submit`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ answers }), // Adjust payload as required by your backend
      });
      const data = await res.json();
      if (res.ok && data.success) {
        toast.success('Exam submitted!');
        // Navigate to results or summary page
        navigate(`/student/exams/${examId}/result`);
      } else {
        toast.error(data.message || 'Failed to submit exam');
      }
    } catch {
      toast.error('Failed to submit exam');
    }
  };

  // Placeholder practice exams (could be fetched from another endpoint)
  const practiceExams: any[] = [];

  /** ----------------------------------------------------------------------
   * Render helpers
   * -------------------------------------------------------------------*/
  const renderLoader = () => (
    <p className="text-center text-gray-500">Loading exams…</p>
  );

  const renderError = () => (
    <p className="text-center text-red-500">{error}</p>
  );

  useEffect(() => {
    const fetchEnrolledCourses = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await fetch('https://lms.threatexpert.cloud//api/student/enrolled-courses', {
          headers: { Authorization: `Bearer ${token}` }
        });
        const data = await res.json();
        setEnrolledCourses(data.data?.enrolledCourses ?? []);
      } catch (err) {
        toast.error('Failed to fetch enrolled courses');
      }
    };
    fetchEnrolledCourses();
  }, []);

  if (startedExam && !submittedResult) {
    return (
      <DashboardLayout>
        <div className="max-w-2xl mx-auto p-6 bg-white rounded shadow">
          <h2 className="text-2xl font-bold mb-2">{startedExam.exam.title}</h2>
          <p className="mb-4">{startedExam.exam.description}</p>
          <div className="mb-4">
            <span className="font-semibold">Duration:</span> {startedExam.exam.duration} min
          </div>
          <form
            onSubmit={async e => {
              e.preventDefault();
              try {
                const token = localStorage.getItem('token');
                const res = await fetch(`https://lms.threatexpert.cloud//api/student/exams/${startedExam.exam.id}/submit`, {
                  method: 'POST',
                  headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`,
                  },
                  body: JSON.stringify({
                    attemptId: startedExam.attempt.id,
                    answers, // your answers object
                  }),
                });
                const data = await res.json();
                if (res.ok && data.success) {
                  toast.success('Exam submitted!');
                  setSubmittedResult(data.data); // Save result to display
                } else {
                  toast.error(data.message || 'Failed to submit exam');
                }
              } catch {
                toast.error('Failed to submit exam');
              }
            }}
          >
            {startedExam.questions.map((q, idx) => (
              <div key={q.id} className="mb-6">
                <div className="font-semibold mb-2">{idx + 1}. {q.questionText}</div>
                {q.questionType === 'mcq' && (
                  <div className="space-y-1">
                    {q.options.map((opt: string, oIdx: number) => (
                      <label key={oIdx} className="block">
                        <input
                          type={q.allowMultiple ? "checkbox" : "radio"}
                          name={`q_${q.id}${q.allowMultiple ? `_${oIdx}` : ''}`}
                          value={opt}
                          checked={
                            q.allowMultiple
                              ? Array.isArray(answers[q.id]) && answers[q.id].includes(opt)
                              : answers[q.id] === opt
                          }
                          onChange={e => {
                            if (q.allowMultiple) {
                              setAnswers(prev => {
                                const prevArr = Array.isArray(prev[q.id]) ? prev[q.id] : [];
                                if (e.target.checked) {
                                  return { ...prev, [q.id]: [...prevArr, opt] };
                                } else {
                                  return { ...prev, [q.id]: prevArr.filter((v: string) => v !== opt) };
                                }
                              });
                            } else {
                              setAnswers(prev => ({ ...prev, [q.id]: opt }));
                            }
                          }}
                          required={!q.allowMultiple}
                        />{' '}
                        {opt}
                      </label>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <Button type="submit" className="mt-4">Submit Exam</Button>
          </form>
        </div>
      </DashboardLayout>
    );
  }

  // Show result after submission
  if (submittedResult) {
    return (
      <DashboardLayout>
        <div className="max-w-2xl mx-auto p-6 bg-white rounded shadow text-center">
          <h2 className="text-2xl font-bold mb-2">Exam Result</h2>
          <p className="mb-2 font-semibold">{submittedResult.examTitle || submittedResult.exam?.title}</p>
          <div className="mb-4">
            <span className="font-semibold">Score:</span>{' '}
            {submittedResult.obtainedMarks ?? submittedResult.score} / {submittedResult.totalMarks}
          </div>
          <div className="mb-4">
            <span className="font-semibold">Status:</span>{' '}
            {submittedResult.passed !== undefined
              ? (submittedResult.passed ? (
                  <span className="text-green-600 font-bold">Passed</span>
                ) : (
                  <span className="text-red-600 font-bold">Failed</span>
                ))
              : (submittedResult.status || 'N/A')}
          </div>
          <Button className="mt-4" onClick={() => {
            setStartedExam(null);
            setSubmittedResult(null);
            setAnswers({});
          }}>
            Back to Exams
          </Button>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 bg-gradient-to-br from-gray-50 via-white to-blue-50 min-h-screen">
        <div className="mb-12 text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-blue-800 to-indigo-600 animate-gradient">
            Exams & Assessments
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Manage your upcoming and completed exams with ease. Track your progress and prepare for success.
          </p>
        </div>

        <Tabs
          value={activeTab}
          onValueChange={(val) => setActiveTab(val as typeof activeTab)}
          className="space-y-10"
        >
          <TabsList className="bg-white/80 backdrop-blur-sm p-2 rounded-2xl shadow-lg border border-gray-100 max-w-3xl mx-auto">
            <TabsTrigger 
              value="upcoming" 
              className="flex items-center gap-3 px-8 py-4 rounded-xl data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-blue-600 data-[state=active]:text-white data-[state=active]:shadow-md transition-all duration-300 hover:bg-gray-50"
            >
              <Calendar className="h-5 w-5" />
              <span className="font-medium text-lg">Upcoming Exams</span>
            </TabsTrigger>
            <TabsTrigger 
              value="completed" 
              className="flex items-center gap-3 px-8 py-4 rounded-xl data-[state=active]:bg-gradient-to-r data-[state=active]:from-green-500 data-[state=active]:to-green-600 data-[state=active]:text-white data-[state=active]:shadow-md transition-all duration-300 hover:bg-gray-50"
            >
              <CheckCircle className="h-5 w-5" />
              <span className="font-medium text-lg">Completed Exams</span>
            </TabsTrigger>
            <TabsTrigger 
              value="practice" 
              className="flex items-center gap-3 px-8 py-4 rounded-xl data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-purple-600 data-[state=active]:text-white data-[state=active]:shadow-md transition-all duration-300 hover:bg-gray-50"
            >
              <FileText className="h-5 w-5" />
              <span className="font-medium text-lg">Practice Tests</span>
            </TabsTrigger>
          </TabsList>

          {/* Upcoming Exams */}
          <TabsContent value="upcoming">
            {loading ? (
              <div className="flex items-center justify-center py-16">
                <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-600 border-t-transparent"></div>
              </div>
            ) : error ? (
              renderError()
            ) : upcomingExams.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {upcomingExams.map((exam) => {
                  const daysRemaining = calculateDaysRemaining(exam.scheduledDate);
                  return (
                    <Card key={exam.id} className="overflow-hidden hover:shadow-2xl transition-all duration-500 border border-gray-100 transform hover:-translate-y-1">
                      <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-8 text-white relative">
                        <div className="absolute top-4 right-4">
                          {daysRemaining <= 3 ? (
                            <Badge variant="destructive" className="flex items-center gap-2 px-4 py-2 bg-red-500/20 text-white border-none rounded-full">
                              <AlertCircle className="h-4 w-4" />
                              <span className="font-medium">{daysRemaining === 0 ? 'Today' : `${daysRemaining} days`}</span>
                            </Badge>
                          ) : (
                            <Badge variant="outline" className="flex items-center gap-2 px-4 py-2 bg-white/10 text-white border-none rounded-full">
                              <Calendar className="h-4 w-4" />
                              <span className="font-medium">{daysRemaining} days</span>
                            </Badge>
                          )}
                        </div>
                        <h3 className="font-bold text-2xl mb-2">{exam.title}</h3>
                        <p className="text-blue-100 text-base">Scheduled Exam</p>
                      </div>
                      <CardContent className="p-8 space-y-8">
                        <div className="grid grid-cols-2 gap-6 text-sm">
                          <div className="flex items-start gap-4 bg-gray-50 p-4 rounded-xl hover:bg-gray-100 transition-colors duration-200">
                            <Calendar className="h-6 w-6 mt-0.5 text-blue-600" />
                            <div>
                              <p className="font-semibold text-gray-900">Scheduled Date</p>
                              <p className="text-gray-600">{formatDate(exam.scheduledDate)}</p>
                              <p className="text-gray-600">{formatTime(exam.scheduledDate)}</p>
                            </div>
                          </div>
                          <div className="flex items-start gap-4 bg-gray-50 p-4 rounded-xl hover:bg-gray-100 transition-colors duration-200">
                            <Clock className="h-6 w-6 mt-0.5 text-blue-600" />
                            <div>
                              <p className="font-semibold text-gray-900">Duration</p>
                              <p className="text-gray-600">{exam.duration} min</p>
                            </div>
                          </div>
                        </div>
                        <div className="grid grid-cols-3 gap-6 text-sm bg-blue-50 p-6 rounded-xl">
                          <div>
                            <p className="font-semibold text-gray-900">Total Marks</p>
                            <p className="text-gray-600 text-lg font-medium">{exam.totalMarks}</p>
                          </div>
                          <div>
                            <p className="font-semibold text-gray-900">Pass Marks</p>
                            <p className="text-gray-600 text-lg font-medium">{exam.passMarks}</p>
                          </div>
                          <div>
                            <p className="font-semibold text-gray-900">Pass %</p>
                            <p className="text-gray-600 text-lg font-medium">{Math.round((exam.passMarks / exam.totalMarks) * 100)}%</p>
                          </div>
                        </div>
                        <Button
                          className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white disabled:bg-gray-400 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] py-6 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl"
                          disabled={
                            exam.ExamAttempts?.some(
                              (a) => a.status === 'completed' || a.status === 'in_progress'
                            )
                          }
                          onClick={() => {
                            // If completed, show score (button is disabled, but for safety)
                            const completedAttempt = exam.ExamAttempts?.find(a => a.status === 'completed');
                            if (completedAttempt) {
                              setSubmittedResult({
                                examTitle: exam.title,
                                score: completedAttempt.score,
                                totalMarks: exam.totalMarks,
                                passed: completedAttempt.score >= exam.passingScore,
                              });
                              return;
                            }
                            // If in progress, continue exam (button is disabled, but for safety)
                            const inProgressAttempt = exam.ExamAttempts?.find(a => a.status === 'in_progress');
                            if (inProgressAttempt) {
                              setStartedExam({
                                attempt: inProgressAttempt,
                                exam,
                                questions: exam.ExamQuestions || [],
                              });
                              return;
                            }
                            // If no attempts, allow to start
                            handleStartExam(exam.id);
                          }}
                        >
                          {exam.ExamAttempts?.find(a => a.status === 'completed')
                            ? "View Score"
                            : exam.ExamAttempts?.find(a => a.status === 'in_progress')
                              ? "Continue Exam"
                              : "Start Exam"}
                        </Button>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            ) : (
              <div >
                {/* <div className="bg-blue-50 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-8">
                  <Calendar className="h-12 w-12 text-blue-600" />
                </div>
                <h3 className="text-3xl font-bold mb-4 text-gray-900">No Upcoming Exams</h3>
                <p className="text-gray-600 text-xl mb-8">No upcoming exams scheduled at the moment.</p>
                <Button variant="outline" className="border-blue-200 text-blue-600 hover:bg-blue-50 px-8 py-6 text-lg rounded-xl">
                  View Completed Exams
                </Button> */}
              </div>
            )}
          </TabsContent>

          {/* Completed Exams */}
          <TabsContent value="completed">
            {loading ? (
              <div className="flex items-center justify-center py-16">
                <div className="animate-spin rounded-full h-16 w-16 border-4 border-green-600 border-t-transparent"></div>
              </div>
            ) : error ? (
              renderError()
            ) : completedExams.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {completedExams.map((exam) => {
                  const percentage = Math.round((exam.obtainedMarks / exam.totalMarks) * 100);
                  return (
                    <Card key={exam.id} className="overflow-hidden hover:shadow-2xl transition-all duration-500 border border-gray-100 transform hover:-translate-y-1">
                      <div
                        className={`p-8 text-white relative ${
                          exam.resultStatus === 'passed' 
                            ? 'bg-gradient-to-r from-green-600 to-green-700' 
                            : 'bg-gradient-to-r from-red-600 to-red-700'
                        }`}
                      >
                        <div className="absolute top-4 right-4">
                          {exam.resultStatus === 'passed' ? (
                            <CheckCircle className="h-8 w-8 text-green-200" />
                          ) : (
                            <XCircle className="h-8 w-8 text-red-200" />
                          )}
                        </div>
                        <h3 className="font-bold text-2xl mb-2">{exam.title}</h3>
                        <p className="text-white/80 text-base">Completed Exam</p>
                      </div>
                      <CardContent className="p-8 space-y-8">
                        <div className="grid grid-cols-2 gap-6 text-sm">
                          <div className="flex items-start gap-4 bg-gray-50 p-4 rounded-xl hover:bg-gray-100 transition-colors duration-200">
                            <Calendar className="h-6 w-6 mt-0.5 text-gray-500" />
                            <div>
                              <p className="font-semibold text-gray-900">Completed On</p>
                              <p className="text-gray-600">{formatDate(exam.attempt.createdAt)}</p>
                            </div>
                          </div>
                          <div className="flex items-start gap-4 bg-gray-50 p-4 rounded-xl hover:bg-gray-100 transition-colors duration-200">
                            <Clock className="h-6 w-6 mt-0.5 text-gray-500" />
                            <div>
                              <p className="font-semibold text-gray-900">Duration</p>
                              <p className="text-gray-600">{exam.duration} min</p>
                            </div>
                          </div>
                        </div>
                        <div className="bg-gray-50 p-6 rounded-xl">
                          <div className="flex justify-between text-sm mb-3">
                            <span className="font-semibold text-gray-900 text-lg">
                              Score: {exam.obtainedMarks} / {exam.totalMarks}
                            </span>
                            <span
                              className={`font-bold text-lg ${
                                exam.resultStatus === 'passed' ? 'text-green-600' : 'text-red-600'
                              }`}
                            >
                              {percentage}%
                            </span>
                          </div>
                          <Progress
                            value={percentage}
                            className={`h-3 rounded-full ${
                              exam.resultStatus === 'passed' ? 'bg-green-100' : 'bg-red-100'
                            }`}
                          />
                          <div className="flex justify-end mt-2 text-sm text-gray-500">
                            Pass mark: {Math.round((exam.passMarks / exam.totalMarks) * 100)}%
                          </div>
                        </div>
                        <div className="flex items-center justify-between pt-6 border-t border-gray-100">
                          <Badge
                            variant="outline"
                            className={`px-4 py-2 rounded-full text-base ${
                              exam.resultStatus === 'passed'
                                ? 'bg-green-50 text-green-700 border-green-200'
                                : 'bg-red-50 text-red-700 border-red-200'
                            }`}
                          >
                            {exam.resultStatus === 'passed' ? 'Passed' : 'Failed'}
                          </Badge>
                          <div className="flex gap-4">
                            <Button variant="outline" size="lg" className="border-gray-200 hover:bg-gray-50 px-6 py-2 rounded-xl">
                              View Results
                            </Button>
                            {exam.resultStatus === 'passed' && (
                              <Button size="lg" className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white flex items-center gap-2 px-6 py-2 rounded-xl shadow-lg hover:shadow-xl">
                                <Award className="h-5 w-5" />
                                Certificate
                              </Button>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            ) : (
              <div >
                {/* <div className="bg-green-50 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-8">
                  <FileText className="h-12 w-12 text-green-600" />
                </div>
                <h3 className="text-3xl font-bold mb-4 text-gray-900">No Exam History</h3>
                <p className="text-gray-600 text-xl mb-8">
                  You haven't completed any exams yet.
                </p>
                <Button variant="outline" className="border-green-200 text-green-600 hover:bg-green-50 px-8 py-6 text-lg rounded-xl">
                  View Upcoming Exams
                </Button> */}
              </div>
            )}
          </TabsContent>

          {/* Practice Exams */}
          <TabsContent value="practice">
            {practiceExams.length === 0 ? (
              <div >
                {/* <div className="bg-purple-50 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-8">
                  <FileText className="h-12 w-12 text-purple-600" />
                </div>
                <h3 className="text-3xl font-bold mb-4 text-gray-900">No Practice Tests</h3>
                <p className="text-gray-600 text-xl mb-8">
                  There are no practice tests available for your courses at the moment.
                </p>
                <Button variant="outline" className="border-purple-200 text-purple-600 hover:bg-purple-50 px-8 py-6 text-lg rounded-xl">
                  Check Back Later
                </Button> */}
              </div>
            ) : null}
          </TabsContent>
        </Tabs>

        {/* Enrolled Courses & Their Exams */}
        <div className="mt-20">
          <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">Your Enrolled Courses</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {enrolledCourses.map((enrollment) => (
              <Card key={enrollment.course.id} className="hover:shadow-2xl transition-all duration-500 border border-gray-100 transform hover:-translate-y-1">
                <CardContent className="p-8">
                  <h3 className="font-bold text-xl text-gray-900 mb-4">{enrollment.course.title}</h3>
                  <p className="text-gray-600 mb-8 text-lg">{enrollment.course.description}</p>
                  <Button
                    className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] py-6 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl"
                    onClick={async () => {
                      setSelectedCourseId(enrollment.course.id);
                      setLoadingExams(true);
                      try {
                        const token = localStorage.getItem('token');
                        const res = await fetch(`https://lms.threatexpert.cloud//api/student/courses/${enrollment.course.id}/exams`, {
                          headers: { Authorization: `Bearer ${token}` }
                        });
                        const data = await res.json();
                        setCourseExams(data.data?.exams ?? []);
                      } catch {
                        toast.error('Failed to fetch exams');
                        setCourseExams([]);
                      } finally {
                        setLoadingExams(false);
                      }
                    }}
                  >
                    View Exams
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Course Exams (if a course is selected) */}
        {selectedCourseId && (
          <div className="mt-20">
            <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">Exams for Selected Course</h2>
            {loadingExams ? (
              <div className="text-center py-16">
                <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-600 border-t-transparent mx-auto"></div>
                <p className="mt-6 text-gray-600 text-lg">Loading exams...</p>
              </div>
            ) : courseExams.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {courseExams.map((exam) => {
                  const isExpanded = expandedExamId === exam.id;
                  const completedAttempt = exam.ExamAttempts?.find(a => a.status === 'completed');
                  const inProgressAttempt = exam.ExamAttempts?.find(a => a.status === 'in_progress');
                  const hasAttempt = !!completedAttempt || !!inProgressAttempt;

                  return (
                    <Card key={exam.id} className="hover:shadow-2xl transition-all duration-500 border border-gray-100 transform hover:-translate-y-1">
                      <CardContent className="p-6">
                        <div
                          className="flex items-center justify-between cursor-pointer"
                          onClick={() => setExpandedExamId(isExpanded ? null : exam.id)}
                        >
                          <div>
                            <h4 className="font-bold text-2xl text-gray-900">{exam.title}</h4>
                            <span className="text-base text-gray-500">{exam.examType?.toUpperCase()}</span>
                          </div>
                          <Button size="lg" variant="outline" className="border-gray-200 hover:bg-gray-50 px-8 py-3 rounded-xl text-lg font-semibold">
                            {isExpanded ? "Hide Details" : "Show Details"}
                          </Button>
                        </div>
                        {isExpanded && (
                          <div className="mt-8 space-y-8">
                            <div className="bg-gray-50 p-8 rounded-xl space-y-6">
                              <p className="text-lg text-gray-700"><b>Description:</b> {exam.description}</p>
                              <p className="text-lg text-gray-700"><b>Duration:</b> {exam.duration} min</p>
                              <p className="text-lg text-gray-700"><b>Total Marks:</b> {exam.totalMarks}</p>
                              <p className="text-lg text-gray-700"><b>Passing Score:</b> {exam.passingScore}</p>
                              <p className="text-lg text-gray-700"><b>Type:</b> {exam.examType}</p>
                            </div>
                            <div>
                              <h5 className="font-bold text-xl text-gray-800 mb-4">Your Attempts</h5>
                              {exam.ExamAttempts && exam.ExamAttempts.length > 0 ? (
                                <ul className="space-y-4">
                                  {exam.ExamAttempts.map((attempt, idx) => (
                                    <li key={attempt.id} className="bg-gray-50 rounded-xl p-6">
                                      <div className="flex flex-wrap gap-6 items-center">
                                        <span className="text-base text-gray-500">Attempt {idx + 1}</span>
                                        <span className="text-base text-gray-700">Status: <b>{attempt.status}</b></span>
                                        {attempt.score !== null && (
                                          <span className="text-base text-gray-700">Score: <b>{attempt.score}</b></span>
                                        )}
                                        {attempt.status === 'completed' && (
                                          <span className={`text-base font-semibold ${attempt.score >= exam.passingScore ? 'text-green-600' : 'text-red-600'}`}>
                                            {attempt.score >= exam.passingScore ? 'Passed' : 'Failed'}
                                          </span>
                                        )}
                                        <span className="text-base text-gray-500">Started: {attempt.startTime ? new Date(attempt.startTime).toLocaleString() : '-'}</span>
                                        {attempt.endTime && (
                                          <span className="text-base text-gray-500">Ended: {new Date(attempt.endTime).toLocaleString()}</span>
                                        )}
                                      </div>
                                      {/* Marked Questions */}
                                      {attempt.answers && Object.keys(attempt.answers).length > 0 && (
                                        <div className="mt-4">
                                          <span className="font-semibold text-base text-gray-700">Marked Questions:</span>
                                          <ul className="list-disc ml-8 text-base text-gray-700 mt-2 space-y-2">
                                            {Object.entries(attempt.answers).map(([qid, ans]) => {
                                              const question = exam.ExamQuestions?.find(q => q.id === qid);
                                              return (
                                                <li key={qid}>
                                                  <span className="font-semibold">{question?.questionText || qid}:</span> <span className="text-blue-700">{Array.isArray(ans) ? ans.join(', ') : ans}</span>
                                                </li>
                                              );
                                            })}
                                          </ul>
                                        </div>
                                      )}
                                    </li>
                                  ))}
                                </ul>
                              ) : (
                                <div className="text-base text-gray-500">No attempts yet.</div>
                              )}
                            </div>
                            {/* Only show questions if there is at least one attempt */}
                            {exam.ExamAttempts && exam.ExamAttempts.length > 0 && (
                              <div>
                                <h5 className="font-bold text-xl text-gray-800 mb-4">Questions</h5>
                                {exam.ExamQuestions && exam.ExamQuestions.length > 0 ? (
                                  <ul className="space-y-4">
                                    {exam.ExamQuestions.map((q, idx) => (
                                      <li key={q.id} className="bg-blue-50 rounded-xl p-6">
                                        <div className="font-semibold text-lg text-gray-900">{idx + 1}. {q.questionText}</div>
                                        <div className="text-base text-gray-700 mt-2">Type: {q.questionType}</div>
                                        <div className="text-base text-gray-700">Marks: {q.marks}</div>
                                        <div className="text-base text-gray-700">Options: {q.options.join(', ')}</div>
                                      </li>
                                    ))}
                                  </ul>
                                ) : (
                                  <div className="text-base text-gray-500">No questions found.</div>
                                )}
                              </div>
                            )}
                            <div>
                              <Button
                                className="w-full bg-blue-600 hover:bg-blue-700 text-white disabled:bg-gray-400 disabled:cursor-not-allowed"
                                disabled={hasAttempt}
                                onClick={async () => {
                                  if (completedAttempt) {
                                    setSubmittedResult({
                                      examTitle: exam.title,
                                      score: completedAttempt.score,
                                      totalMarks: exam.totalMarks,
                                      passed: completedAttempt.score >= exam.passingScore,
                                    });
                                  } else if (inProgressAttempt) {
                                    setStartedExam({
                                      attempt: inProgressAttempt,
                                      exam,
                                      questions: exam.ExamQuestions || [],
                                    });
                                  } else {
                                    // FIX: Call backend to create a new attempt
                                    try {
                                      const token = localStorage.getItem('token');
                                      const res = await fetch(`https://lms.threatexpert.cloud//api/student/exams/${exam.id}/start`, {
                                        method: 'POST',
                                        headers: {
                                          'Content-Type': 'application/json',
                                          Authorization: `Bearer ${token}`,
                                        },
                                      });
                                      const data = await res.json();
                                      if (res.ok && data.success) {
                                        setStartedExam({
                                          attempt: data.data.attempt, // <-- This will have a real id
                                          exam: data.data.exam || exam,
                                          questions: data.data.questions || exam.ExamQuestions || [],
                                        });
                                      } else {
                                        toast.error(data.message || 'Failed to start exam');
                                      }
                                    } catch {
                                      toast.error('Failed to start exam');
                                    }
                                  }
                                }}
                              >
                                {completedAttempt
                                  ? "View Score"
                                  : inProgressAttempt
                                    ? "Continue Exam"
                                    : "Start Exam"}
                              </Button>
                            </div>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            ) : (
              <div className="text-center bg-white rounded-3xl shadow-lg p-16 border border-gray-100 max-w-3xl mx-auto">
                <div className="bg-blue-50 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-8">
                  <FileText className="h-12 w-12 text-blue-600" />
                </div>
                <h3 className="text-3xl font-bold mb-4 text-gray-900">No Exams Available</h3>
                <p className="text-gray-600 text-xl mb-8">No exams found for this course.</p>
                <Button variant="outline" className="border-blue-200 text-blue-600 hover:bg-blue-50 px-8 py-6 text-lg rounded-xl">
                  View Other Courses
                </Button>
              </div>
            )}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default ExamsPage;
