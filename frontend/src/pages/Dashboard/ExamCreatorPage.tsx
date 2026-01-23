import { useState, useEffect } from 'react';
import { DashboardLayout } from '@/components/layouts/DashboardLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogHeader, 
  DialogTitle,
  DialogFooter
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from '@/components/ui/sonner';
import { Switch } from '@/components/ui/switch';
import { 
  Clock, 
  FilePlus, 
  FileCheck, 
  Pencil, 
  Copy, 
  Eye, 
  CheckCircle, 
  XCircle, 
  Trash2,
  Plus,
  Loader2,
  AlertCircle,
  VideoOff,
  ListChecks
} from 'lucide-react';

// Types for exam-related data
interface ExamQuestion {
  id: string;
  question: string;
  type: 'multiple-choice' | 'true-false' | 'short-answer';
  options?: string[];
  correctAnswer: string | string[];
  marks: number; // <-- added marks property
}

interface Exam {
  id: string;
  title: string;
  courseId: string;
  courseName: string;
  description: string;
  timeLimit: number;
  passingScore: number;
  status: 'draft' | 'published' | 'pending' | 'rejected';
  questions: ExamQuestion[];
  requiresProctoring: boolean;
  attempts: number;
  created: string;
  dueDate?: string;
  totalMarks: number; // <-- added totalMarks property
}

// Mock courses data


// Mock exams data


const ExamCreatorPage = () => {
  const [activeTab, setActiveTab] = useState('active');
  const [exams, setExams] = useState<Exam[]>([]);
  const [isNewExamDialogOpen, setIsNewExamDialogOpen] = useState(false);
  const [isQuestionDialogOpen, setIsQuestionDialogOpen] = useState(false);
  const [isExamPreviewOpen, setIsExamPreviewOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [currentExam, setCurrentExam] = useState<Exam | null>(null);
  const [examToDelete, setExamToDelete] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  
  const [newExam, setNewExam] = useState({
    title: '',
    courseId: '',
    description: '',
    timeLimit: '60',
    passingScore: '70',
    requiresProctoring: true,
    dueDate: '',
    totalMarks: '' // <-- add this
  });
  
  const [newQuestion, setNewQuestion] = useState({
    question: '',
    type: 'multiple-choice',
    options: ['', '', '', ''],
    correctOption: '0',
    correctAnswer: '',
    isTrueFalse: 'true',
    marks: 1 // <-- educator can input marks per question
  });

  // State for new exam questions
  const [newExamQuestions, setNewExamQuestions] = useState<any[]>([]);
  
  // Add state for courses
  const [courses, setCourses] = useState<{ id: string; title: string }[]>([]);

  // Move fetchExams to component scope so it can be called elsewhere
  const fetchExams = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const res = await fetch('https://lms.threatexpert.cloud//api/educator/exams', {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.message || 'Failed to fetch exams');
      }
      const data = await res.json();
      if (data.success && data.data && Array.isArray(data.data.exams)) {
        const mappedExams = data.data.exams.map((exam: any) => {
          const course = courses.find(c => c.id === exam.courseId);
          return {
            id: exam.id,
            title: exam.title,
            courseId: exam.courseId,
            courseName: course ? course.title : '', // <-- set course name here
            description: exam.description,
            timeLimit: exam.duration,
            passingScore: exam.passingScore,
            status: exam.status === 'approved' ? 'published' : exam.status,
            requiresProctoring: exam.isProctored,
            attempts: 0,
            created: exam.createdAt.split('T')[0],
            dueDate: undefined,
            questions: (exam.ExamQuestions || []).map((q: any) => ({
              id: q.id,
              question: q.questionText,
              type: 
                q.questionType === 'mcq' ? 'multiple-choice' :
                q.questionType === 'short_answer' ? 'short-answer' :
                q.questionType === 'true_false' ? 'true-false' : q.questionType,
              options: q.options,
              correctAnswer: q.correctAnswer
            }))
          };
        });
        setExams(mappedExams);
      }
    } catch (err) {
      toast.error('Failed to fetch exams');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExams();
  }, []);
  
  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await fetch('https://lms.threatexpert.cloud//api/educator/mycourses', {
          headers: { Authorization: `Bearer ${token}` }
        });
        const data = await res.json();
        if (data.success && Array.isArray(data.data?.courses)) {
          setCourses(data.data.courses.map((c: any) => ({
            id: c.id,
            title: c.title
          })));
        }
      } catch {
        toast.error('Failed to fetch courses');
      }
    };
    fetchCourses();
  }, []);
  
  useEffect(() => {
    if (courses.length > 0) {
      fetchExams();
    }
    // eslint-disable-next-line
  }, [courses]);
  
  const handleExamChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setNewExam({
      ...newExam,
      [name]: value
    });
  };
  
  const handleToggleProctoringChange = (checked: boolean) => {
    setNewExam({
      ...newExam,
      requiresProctoring: checked
    });
  };
  
  const handleQuestionChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setNewQuestion({
      ...newQuestion,
      [name]: value
    });
  };
  
  const handleOptionChange = (index: number, value: string) => {
    const updatedOptions = [...newQuestion.options];
    updatedOptions[index] = value;
    setNewQuestion({
      ...newQuestion,
      options: updatedOptions
    });
  };
  
  // 3. Update handleCreateExam to POST with questions
const handleCreateExam = async (e: React.FormEvent) => {
  e.preventDefault();

  if (!newExam.courseId) {
    toast.error('Please select a course');
    return;
  }
  if (!newExam.totalMarks || Number(newExam.totalMarks) < 1) {
    toast.error('Please enter total marks (must be at least 1)');
    return;
  }

  const payload = {
    title: newExam.title,
    description: newExam.description,
    duration: parseInt(newExam.timeLimit),
    passingScore: parseInt(newExam.passingScore),
    totalMarks: Number(newExam.totalMarks), // <-- use educator's value
    examType: "mcq",
    isProctored: newExam.requiresProctoring,
    questions: newExamQuestions
  };

  setLoading(true);
  try {
    const token = localStorage.getItem('token');
    const res = await fetch(
      `https://lms.threatexpert.cloud//api/educator/courses/${newExam.courseId}/exams`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      }
    );
    const data = await res.json();
    if (data.success) {
      toast.success('New exam created successfully');
      setIsNewExamDialogOpen(false);
      setActiveTab('drafts');
      setNewExamQuestions([]);
      fetchExams(); // Refresh exams
    } else {
      toast.error(data.message || 'Failed to create exam');
    }
  } catch {
    toast.error('Failed to create exam');
  } finally {
    setLoading(false);
  }
};

  const handleAddQuestion = (e: React.FormEvent) => {
    e.preventDefault();

    // Validate the question
    if (!newQuestion.question.trim()) {
      toast.error('Please enter a question');
      return;
    }

    let correctAnswer: string | string[] = '';

    if (newQuestion.type === 'multiple-choice') {
      const selectedOption = parseInt(newQuestion.correctOption);
      correctAnswer = newQuestion.options[selectedOption];
      if (!correctAnswer || newQuestion.options.some(opt => !opt.trim())) {
        toast.error('Please fill in all options and select a correct answer');
        return;
      }
    } else if (newQuestion.type === 'true-false') {
      correctAnswer = newQuestion.isTrueFalse;
    } else if (newQuestion.type === 'short-answer') {
      if (!newQuestion.correctAnswer.trim()) {
        toast.error('Please provide an answer for the short answer question');
        return;
      }
      correctAnswer = newQuestion.correctAnswer.split(',').map(ans => ans.trim());
    }

    // Format for backend
    const backendQuestion = {
      questionText: newQuestion.question,
      questionType:
        newQuestion.type === 'multiple-choice'
          ? 'mcq'
          : newQuestion.type === 'true-false'
          ? 'true_false'
          : 'short_answer',
      options: newQuestion.type === 'multiple-choice' ? newQuestion.options : undefined,
      correctAnswer,
      marks: newQuestion.marks // <-- include marks
    };

    // If editing an existing exam, update backend
    if (currentExam && activeTab === 'edit') {
      // Convert backendQuestion to ExamQuestion shape with a generated id
      const newExamQuestion: ExamQuestion = {
        id: `q${currentExam.questions.length + 1}-${Date.now()}`,
        question: backendQuestion.questionText,
        type:
          backendQuestion.questionType === 'mcq'
            ? 'multiple-choice'
            : backendQuestion.questionType === 'true_false'
            ? 'true-false'
            : 'short-answer',
        options: backendQuestion.options,
        correctAnswer: backendQuestion.correctAnswer,
        marks: backendQuestion.marks // <-- add marks property
      };
      const updatedExam: Exam = {
        ...currentExam,
        questions: [...currentExam.questions, newExamQuestion]
      };
      setCurrentExam(updatedExam);
      setExams(exams.map(exam => 
        exam.id === currentExam.id ? updatedExam : exam
      ));
      handleUpdateExam(updatedExam); // <-- PUT to backend
    } else {
      // Creating a new exam (not yet saved)
      setNewExamQuestions([...newExamQuestions, backendQuestion]);
    }

    setIsQuestionDialogOpen(false);
    toast.success('Question added successfully');

    // Reset form
    setNewQuestion({
      question: '',
      type: 'multiple-choice',
      options: ['', '', '', ''],
      correctOption: '0',
      correctAnswer: '',
      isTrueFalse: 'true',
      marks: 1
    });
  };
  
  const handlePublishExam = async (exam: Exam) => {
    if (exam.questions.length === 0) {
      toast.error('Cannot publish an exam with no questions');
      return;
    }

    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const payload = {
        title: exam.title,
        description: exam.description,
        duration: exam.timeLimit,
        passingScore: exam.passingScore,
        totalMarks: exam.totalMarks, // <-- use educator's value
        examType: "mcq",
        isProctored: exam.requiresProctoring,
        requiresScreenSharing: exam.requiresScreenSharing ?? true,
        requiresMicrophone: exam.requiresMicrophone ?? true,
        requiresCamera: exam.requiresCamera ?? false,
        status: "pending",
        questions: exam.questions.map(q => ({
          questionText: q.question,
          questionType: q.type === 'multiple-choice' ? 'mcq' : q.type === 'true-false' ? 'true_false' : 'short_answer',
          options: q.options,
          correctAnswer: q.correctAnswer,
          marks: q.marks // <-- use marks per question if present
        }))
      };

      const res = await fetch(
        `https://lms.threatexpert.cloud//api/educator/exams/${exam.id}/submit`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(payload),
        }
      );
      const data = await res.json();
      if (data.success) {
        toast.success('Exam published successfully');
        fetchExams();
        setCurrentExam({ ...exam, status: 'pending' });
        setActiveTab('active');
      } else {
        toast.error(data.message || 'Failed to publish exam');
      }
    } catch {
      toast.error('Failed to publish exam');
    } finally {
      setLoading(false);
    }
  };
  
  const handleDeleteExam = async () => {
    if (!examToDelete) return;
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(
        `https://lms.threatexpert.cloud//api/educator/exams/${examToDelete}`,
        {
          method: 'DELETE',
          headers: { Authorization: `Bearer ${token}` }
        }
      );
      const data = await res.json();
      if (data.success) {
        setExams(exams.filter(exam => exam.id !== examToDelete));
        if (currentExam && currentExam.id === examToDelete) {
          setCurrentExam(null);
          setActiveTab('active');
        }
        setExamToDelete(null);
        setIsDeleteDialogOpen(false);
        toast.success('Exam deleted successfully');
      } else {
        toast.error(data.message || 'Failed to delete exam');
      }
    } catch {
      toast.error('Failed to delete exam');
    } finally {
      setLoading(false);
    }
  };
  
  const handleDeleteQuestion = (questionId: string) => {
    if (!currentExam) return;
    
    const updatedQuestions = currentExam.questions.filter(q => q.id !== questionId);
    const updatedExam = {
      ...currentExam,
      questions: updatedQuestions
    };
    
    setExams(exams.map(exam => 
      exam.id === currentExam.id ? updatedExam : exam
    ));
    
    setCurrentExam(updatedExam);
    toast.success('Question deleted successfully');
  };
  
  const handleUpdateExam = async (updatedExam: Exam) => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const payload = {
        title: updatedExam.title,
        description: updatedExam.description,
        duration: updatedExam.timeLimit,
        passingScore: updatedExam.passingScore,
        totalMarks: updatedExam.totalMarks, // <-- use educator's value
        examType: "mcq",
        isProctored: updatedExam.requiresProctoring,
        questions: updatedExam.questions.map(q => ({
          questionText: q.question,
          questionType: q.type === 'multiple-choice' ? 'mcq' : q.type === 'true-false' ? 'true_false' : 'short_answer',
          options: q.options,
          correctAnswer: q.correctAnswer,
          marks: q.marks // <-- use marks per question if present
        }))
      };

      const res = await fetch(`https://lms.threatexpert.cloud//api/educator/exams/${updatedExam.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (data.success) {
        toast.success('Exam updated successfully');
        fetchExams();
      } else {
        toast.error(data.message || 'Failed to update exam');
      }
    } catch {
      toast.error('Failed to update exam');
    } finally {
      setLoading(false);
    }
  };
  
  const handleAddQuestionToExistingExam = (question: any) => {
    if (!currentExam) return;
    const updatedExam = {
      ...currentExam,
      questions: [...currentExam.questions, question]
    };
    setCurrentExam(updatedExam);
    handleUpdateExam(updatedExam);
  };
  
  const activeExams = exams.filter(exam => exam.status === 'published');
  const draftExams = exams.filter(exam => exam.status === 'draft');
  const pendingExams = exams.filter(
    exam => exam.status === 'pending' || exam.status === 'rejected'
  );
  
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric',
      month: 'short', 
      day: 'numeric'
    });
  };
  
  const [isResultsDialogOpen, setIsResultsDialogOpen] = useState(false);
  const [examResults, setExamResults] = useState<any[]>([]);
  const [resultsLoading, setResultsLoading] = useState(false);
  const [resultsExamTitle, setResultsExamTitle] = useState('');

  const handleViewResults = async (exam: Exam) => {
    setResultsLoading(true);
    setResultsExamTitle(exam.title);
    setIsResultsDialogOpen(true);
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(
        `https://lms.threatexpert.cloud//api/educator/exams/${exam.id}/scores`,
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );
      const data = await res.json();
      if (data.success && Array.isArray(data.data?.scores)) {
        setExamResults(data.data.scores);
      } else {
        setExamResults([]);
        toast.error(data.message || 'Failed to fetch results');
      }
    } catch {
      setExamResults([]);
      toast.error('Failed to fetch results');
    } finally {
      setResultsLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Exam Creator</h1>
            <p className="text-muted-foreground">
              Create and manage exams for your courses
            </p>
          </div>
          <Button onClick={() => setIsNewExamDialogOpen(true)}>
            <FilePlus className="mr-2 h-4 w-4" />
            Create New Exam
          </Button>
        </div>
        
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="active">Published ({activeExams.length})</TabsTrigger>
            <TabsTrigger value="pending">Pending ({pendingExams.length})</TabsTrigger>
            <TabsTrigger value="drafts">Drafts ({draftExams.length})</TabsTrigger>
            {currentExam && <TabsTrigger value="edit">Editing: {currentExam.title}</TabsTrigger>}
          </TabsList>
          
          <TabsContent value="active" className="mt-6">
            {activeExams.length > 0 ? (
              <div className="bg-white rounded-lg shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Exam
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Course
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Due Date
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Attempts
                        </th>
                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {activeExams.map((exam) => (
                        <tr key={exam.id}>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <div className="flex-shrink-0 h-10 w-10 rounded bg-accardme-purple-lighter flex items-center justify-center">
                                <FileCheck className="h-5 w-5 text-accardme-purple" />
                              </div>
                              <div className="ml-4">
                                <div className="text-sm font-medium text-gray-900 flex items-center gap-2">
                                  {exam.title}
                                  <Badge 
                                    variant={
                                      exam.status === 'pending'
                                        ? 'outline'
                                        : exam.status === 'rejected'
                                        ? 'destructive'
                                        : 'default'
                                    }
                                    className="text-xs"
                                  >
                                    {exam.status === 'pending'
                                      ? 'Pending'
                                      : exam.status === 'rejected'
                                      ? 'Rejected'
                                      : exam.status.charAt(0).toUpperCase() + exam.status.slice(1)}
                                  </Badge>
                                </div>
                                <div className="text-xs text-gray-500">
                                  {exam.questions.length} questions • {exam.timeLimit} minutes
                                </div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm text-gray-900">{exam.courseName}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm text-gray-900">
                              {exam.dueDate ? formatDate(exam.dueDate) : 'No due date'}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm text-gray-900">{exam.attempts}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                            <div className="flex justify-end space-x-2">
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => {
                                  setCurrentExam(exam);
                                  setIsExamPreviewOpen(true);
                                }}
                              >
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => {
                                  setCurrentExam(exam);
                                  setActiveTab('edit');
                                }}
                              >
                                <Pencil className="h-4 w-4" />
                              </Button>
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => {
                                  setCurrentExam(exam);
                                  toast.success('Exam copied successfully');
                                }}
                              >
                                <Copy className="h-4 w-4" />
                              </Button>
                              <Button 
                                variant="destructive" 
                                size="sm"
                                onClick={() => {
                                  setExamToDelete(exam.id);
                                  setIsDeleteDialogOpen(true);
                                }}
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleViewResults(exam)}
                              >
                                <ListChecks className="h-4 w-4 mr-1" />
                                View Results
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : (
              <div className="text-center bg-white rounded-lg shadow-sm p-12 border border-gray-100">
                <FileCheck className="h-12 w-12 mx-auto text-gray-400 mb-4" />
                <h3 className="text-xl font-semibold mb-2">No Published Exams</h3>
                <p className="text-gray-600 mb-4 max-w-md mx-auto">
                  You don't have any published exams yet. Create a new exam and publish it when ready.
                </p>
                <Button onClick={() => setIsNewExamDialogOpen(true)}>
                  Create New Exam
                </Button>
              </div>
            )}
          </TabsContent>
          
          <TabsContent value="pending" className="mt-6">
            {pendingExams.length > 0 ? (
              <div className="bg-white rounded-lg shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Exam
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Course
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Due Date
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Attempts
                        </th>
                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {pendingExams.map((exam) => (
                        <tr key={exam.id}>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <div className="flex-shrink-0 h-10 w-10 rounded bg-yellow-100 flex items-center justify-center">
                                <AlertCircle className="h-5 w-5 text-yellow-500" />
                              </div>
                              <div className="ml-4">
                                <div className="text-sm font-medium text-gray-900">{exam.title}</div>
                                <div className="text-xs text-gray-500">
                                  {exam.questions.length} questions • {exam.timeLimit} minutes
                                </div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm text-gray-900">{exam.courseName}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm text-gray-900">
                              {exam.dueDate ? formatDate(exam.dueDate) : 'No due date'}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm text-gray-900">{exam.attempts}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                            <div className="flex justify-end space-x-2">
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => {
                                  setCurrentExam(exam);
                                  setIsExamPreviewOpen(true);
                                }}
                              >
                                <Eye className="h-4 w-4" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : (
              <div className="text-center bg-white rounded-lg shadow-sm p-12 border border-gray-100">
                <AlertCircle className="h-12 w-12 mx-auto text-yellow-400 mb-4" />
                <h3 className="text-xl font-semibold mb-2">No Pending Exams</h3>
                <p className="text-gray-600 mb-4 max-w-md mx-auto">
                  You don't have any exams pending approval.
                </p>
              </div>
            )}
          </TabsContent>
          
          <TabsContent value="drafts" className="mt-6">
            {draftExams.length > 0 ? (
              <div className="bg-white rounded-lg shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Exam
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Course
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Created
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Questions
                        </th>
                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {draftExams.map((exam) => (
                        <tr key={exam.id}>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <div className="flex-shrink-0 h-10 w-10 rounded bg-gray-100 flex items-center justify-center">
                                <Pencil className="h-5 w-5 text-gray-500" />
                              </div>
                              <div className="ml-4">
                                <div className="text-sm font-medium text-gray-900">{exam.title}</div>
                                <Badge 
                                  variant={exam.status === 'pending' ? 'outline' : 'destructive'}
                                  className="text-xs"
                                >
                                  {exam.status === 'pending' ? 'Pending' : 'Rejected'}
                                </Badge>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm text-gray-900">{exam.courseName}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm text-gray-900">{formatDate(exam.created)}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm text-gray-900">{exam.questions.length}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                            <div className="flex justify-end space-x-2">
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => {
                                  setCurrentExam(exam);
                                  setActiveTab('edit');
                                }}
                              >
                                <Pencil className="h-4 w-4" />
                              </Button>
                              <Button 
                                variant={exam.questions.length > 0 ? "default" : "outline"}
                                size="sm"
                                onClick={() => {
                                  if (exam.questions.length === 0) {
                                    setCurrentExam(exam);
                                    setActiveTab('edit');
                                    setIsQuestionDialogOpen(true); // Open add question dialog
                                  } else {
                                    handlePublishExam(exam);
                                  }
                                }}
                              >
                                {exam.questions.length > 0 ? "Publish" : "Add Questions"}
                              </Button>
                              <Button 
                                variant="destructive" 
                                size="sm"
                                onClick={() => {
                                  setExamToDelete(exam.id);
                                  setIsDeleteDialogOpen(true);
                                }}
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : (
              <div className="text-center bg-white rounded-lg shadow-sm p-12 border border-gray-100">
                <Pencil className="h-12 w-12 mx-auto text-gray-400 mb-4" />
                <h3 className="text-xl font-semibold mb-2">No Draft Exams</h3>
                <p className="text-gray-600 mb-4 max-w-md mx-auto">
                  You don't have any exam drafts. Start by creating a new exam.
                </p>
                <Button onClick={() => setIsNewExamDialogOpen(true)}>
                  Create New Exam
                </Button>
              </div>
            )}
          </TabsContent>
          
          <TabsContent value="edit" className="mt-6">
            {currentExam && (
              <div className="space-y-6">
                <div className="bg-white rounded-lg shadow-sm p-6">
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
                    <div>
                      <h2 className="text-xl font-semibold">{currentExam.title}</h2>
                      <p className="text-gray-500 mt-1">{currentExam.courseName}</p>
                    </div>
                    <div className="flex items-center mt-4 md:mt-0 space-x-3">
                      <Badge 
                        variant={currentExam.status === 'published' ? 'default' : 'outline'}
                        className="text-xs"
                      >
                        {currentExam.status === 'published' ? 'Published' : 'Draft'}
                      </Badge>
                      <span className="text-sm text-gray-500">
                        {currentExam.questions.length} questions • {currentExam.timeLimit} minutes
                      </span>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <div className="bg-gray-50 p-4 rounded">
                      <p className="text-sm font-medium text-gray-500 mb-1">Passing Score</p>
                      <p className="text-lg font-semibold">{currentExam.passingScore}%</p>
                    </div>
                    <div className="bg-gray-50 p-4 rounded">
                      <p className="text-sm font-medium text-gray-500 mb-1">Proctoring</p>
                      <p className="text-lg font-semibold flex items-center">
                        {currentExam.requiresProctoring ? (
                          <>
                            <CheckCircle className="h-5 w-5 text-green-500 mr-1" />
                            Required
                          </>
                        ) : (
                          <>
                            <XCircle className="h-5 w-5 text-gray-400 mr-1" />
                            Not Required
                          </>
                        )}
                      </p>
                    </div>
                    <div className="bg-gray-50 p-4 rounded">
                      <p className="text-sm font-medium text-gray-500 mb-1">Due Date</p>
                      <p className="text-lg font-semibold">
                        {currentExam.dueDate ? formatDate(currentExam.dueDate) : 'No due date'}
                      </p>
                    </div>
                  </div>
                  
                  {/* Show added questions */}
                  <div className="mb-4">
                    <div className="flex justify-between items-center mb-2">
                      <h4 className="font-medium">Questions ({newExamQuestions.length})</h4>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => setIsQuestionDialogOpen(true)}
                      >
                        <Plus className="mr-2 h-4 w-4" />
                        Add Question
                      </Button>
                    </div>
                    {newExamQuestions.length === 0 ? (
                      <div className="text-sm text-gray-500">No questions added yet.</div>
                    ) : (
                      <ul className="space-y-2">
                        {newExamQuestions.map((q, idx) => (
                          <li key={idx} className="border rounded p-2">
                            <span className="font-semibold">{idx + 1}.</span> {q.questionText}
                            <span className="ml-2 text-xs text-gray-400">({q.questionType})</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                  
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-medium">Questions</h3>
                    <Button onClick={() => setIsQuestionDialogOpen(true)}>
                      <Plus className="mr-2 h-4 w-4" />
                      Add Question
                    </Button>
                  </div>
                  
                  {currentExam.questions.length > 0 ? (
                    <div className="space-y-4">
                      {currentExam.questions.map((question, index) => (
                        <div key={question.id} className="border rounded-md p-4 relative">
                          <div className="absolute top-4 right-4 flex space-x-2">
                            <Button 
                              variant="destructive" 
                              size="sm"
                              onClick={() => handleDeleteQuestion(question.id)}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                          
                          <div className="pr-14">
                            <Badge variant="outline" className="mb-2">
                              {question.type === 'multiple-choice' && 'Multiple Choice'}
                              {question.type === 'true-false' && 'True / False'}
                              {question.type === 'short-answer' && 'Short Answer'}
                            </Badge>
                            
                            <h4 className="text-base font-medium mb-2">
                              {index + 1}. {question.question}
                            </h4>
                            
                            {question.type === 'multiple-choice' && question.options && (
                              <ul className="space-y-2 mt-3">
                                {question.options.map((option, optIndex) => (
                                  <li key={optIndex} className="flex items-center">
                                    <div className={`h-5 w-5 rounded-full flex items-center justify-center mr-2 ${
                                      option === question.correctAnswer 
                                        ? 'bg-green-100 text-green-700 border border-green-300' 
                                        : 'bg-gray-100 text-gray-500 border border-gray-300'
                                    }`}>
                                      {String.fromCharCode(65 + optIndex)}
                                    </div>
                                    <span className={option === question.correctAnswer ? 'font-medium' : ''}>
                                      {option}
                                    </span>
                                    {option === question.correctAnswer && (
                                      <CheckCircle className="text-green-500 h-4 w-4 ml-2" />
                                    )}
                                  </li>
                                ))}
                              </ul>
                            )}
                            
                            {question.type === 'true-false' && (
                              <div className="flex space-x-4 mt-3">
                                <div className={`flex items-center px-3 py-1 rounded ${
                                  question.correctAnswer === 'true' 
                                    ? 'bg-green-100 text-green-700' 
                                    : 'bg-gray-100 text-gray-700'
                                }`}>
                                  <span>True</span>
                                  {question.correctAnswer === 'true' && (
                                    <CheckCircle className="text-green-500 h-4 w-4 ml-2" />
                                  )}
                                </div>
                                <div className={`flex items-center px-3 py-1 rounded ${
                                  question.correctAnswer === 'false' 
                                    ? 'bg-green-100 text-green-700' 
                                    : 'bg-gray-100 text-gray-700'
                                }`}>
                                  <span>False</span>
                                  {question.correctAnswer === 'false' && (
                                    <CheckCircle className="text-green-500 h-4 w-4 ml-2" />
                                  )}
                                </div>
                              </div>
                            )}
                            
                            {question.type === 'short-answer' && (
                              <div className="mt-3">
                                <div className="bg-gray-50 p-3 rounded border">
                                  <p className="text-sm font-medium text-gray-700 mb-1">Accepted Answers:</p>
                                  <p className="text-sm">
                                    {Array.isArray(question.correctAnswer) 
                                      ? question.correctAnswer.join(', ') 
                                      : question.correctAnswer}
                                  </p>
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8 bg-gray-50 rounded-md">
                      <AlertCircle className="h-10 w-10 text-gray-400 mx-auto mb-2" />
                      <p className="text-gray-600">No questions added yet</p>
                      <Button 
                        variant="outline" 
                        className="mt-4"
                        onClick={() => setIsQuestionDialogOpen(true)}
                      >
                        Add Your First Question
                      </Button>
                    </div>
                  )}
                </div>
                
                <div className="flex justify-end space-x-3">
                  {currentExam.status === 'draft' ? (
                    <Button
                      onClick={() => handlePublishExam(currentExam)}
                      disabled={currentExam.questions.length === 0}
                    >
                      {currentExam.questions.length === 0 ? (
                        'Add Questions to Publish'
                      ) : (
                        <>
                          <FileCheck className="mr-2 h-4 w-4" />
                          Publish Exam
                        </>
                      )}
                    </Button>
                  ) : (
                    <Button variant="outline">
                      <Eye className="mr-2 h-4 w-4" />
                      Preview Exam
                    </Button>
                  )}
                </div>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
      
      {/* Create New Exam Dialog */}
      <Dialog open={isNewExamDialogOpen} onOpenChange={setIsNewExamDialogOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Create New Exam</DialogTitle>
            <DialogDescription>
              Set up the basic information for your exam.
            </DialogDescription>
          </DialogHeader>
          
          <form onSubmit={handleCreateExam} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="title">Exam Title</Label>
              <Input
                id="title"
                name="title"
                value={newExam.title}
                onChange={handleExamChange}
                placeholder="e.g., Network Security Final Exam"
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="courseId">Course</Label>
              <Select 
                value={newExam.courseId} 
                onValueChange={(value) => setNewExam({...newExam, courseId: value})}
                required
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select a course" />
                </SelectTrigger>
                <SelectContent>
                  {courses.map(course => (
                    <SelectItem key={course.id} value={course.id}>
                      {course.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="description">Exam Description</Label>
              <Textarea
                id="description"
                name="description"
                value={newExam.description}
                onChange={handleExamChange}
                placeholder="Brief description of the exam content"
                rows={3}
              />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="timeLimit">Time Limit (minutes)</Label>
                <Input
                  id="timeLimit"
                  name="timeLimit"
                  type="number"
                  min="5"
                  value={newExam.timeLimit}
                  onChange={handleExamChange}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="passingScore">Passing Score (%)</Label>
                <Input
                  id="passingScore"
                  name="passingScore"
                  type="number"
                  min="1"
                  max="100"
                  value={newExam.passingScore}
                  onChange={handleExamChange}
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="dueDate">Due Date (optional)</Label>
              <Input
                id="dueDate"
                name="dueDate"
                type="date"
                value={newExam.dueDate}
                onChange={handleExamChange}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="totalMarks">Total Marks</Label>
              <Input
                id="totalMarks"
                name="totalMarks"
                type="number"
                min="1"
                value={newExam.totalMarks}
                onChange={handleExamChange}
                placeholder="e.g. 100"
                required
              />
            </div>
            
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="requiresProctoring" className="text-base">Require Proctoring</Label>
                <p className="text-sm text-gray-500">
                  Students will need to share their screen and enable camera during the exam
                </p>
              </div>
              <Switch 
                id="requiresProctoring"
                checked={newExam.requiresProctoring}
                onCheckedChange={handleToggleProctoringChange}
              />
            </div>
            
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsNewExamDialogOpen(false)} type="button">
                Cancel
              </Button>
              <Button type="submit">Create Exam</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
      
      {/* Add Question Dialog */}
      <Dialog open={isQuestionDialogOpen} onOpenChange={setIsQuestionDialogOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Add Question</DialogTitle>
            <DialogDescription>
              Create a new question for your exam.
            </DialogDescription>
          </DialogHeader>
          
          <form onSubmit={handleAddQuestion} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="question">Question</Label>
              <Textarea
                id="question"
                name="question"
                value={newQuestion.question}
                onChange={handleQuestionChange}
                placeholder="Enter your question here"
                rows={3}
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="type">Question Type</Label>
              <Select 
                value={newQuestion.type} 
                onValueChange={(value) => setNewQuestion({...newQuestion, type: value})}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="multiple-choice">Multiple Choice</SelectItem>
                  <SelectItem value="true-false">True / False</SelectItem>
                  <SelectItem value="short-answer">Short Answer</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            {newQuestion.type === 'multiple-choice' && (
              <div className="space-y-4">
                <div>
                  <Label className="mb-2 block">Options</Label>
                  {newQuestion.options.map((option, index) => (
                    <div key={index} className="flex items-center mb-3">
                      <div className="bg-gray-100 text-gray-700 rounded-full h-6 w-6 flex items-center justify-center mr-2">
                        {String.fromCharCode(65 + index)}
                      </div>
                      <Input
                        value={option}
                        onChange={(e) => handleOptionChange(index, e.target.value)}
                        placeholder={`Option ${String.fromCharCode(65 + index)}`}
                        className="flex-1"
                      />
                    </div>
                  ))}
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="correctOption">Correct Answer</Label>
                  <Select 
                    value={newQuestion.correctOption} 
                    onValueChange={(value) => setNewQuestion({...newQuestion, correctOption: value})}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select correct answer" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="0">Option A</SelectItem>
                      <SelectItem value="1">Option B</SelectItem>
                      <SelectItem value="2">Option C</SelectItem>
                      <SelectItem value="3">Option D</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            )}
            
            {newQuestion.type === 'true-false' && (
              <div className="space-y-2">
                <Label htmlFor="isTrueFalse">Correct Answer</Label>
                <Select 
                  value={newQuestion.isTrueFalse} 
                  onValueChange={(value) => setNewQuestion({...newQuestion, isTrueFalse: value})}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select correct answer" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="true">True</SelectItem>
                    <SelectItem value="false">False</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            )}
            
            {newQuestion.type === 'short-answer' && (
              <div className="space-y-2">
                <Label htmlFor="correctAnswer">
                  Accepted Answers (comma-separated)
                </Label>
                <Textarea
                  id="correctAnswer"
                  name="correctAnswer"
                  value={newQuestion.correctAnswer}
                  onChange={handleQuestionChange}
                  placeholder="Enter accepted answers, separated by commas"
                  rows={2}
                />
                <p className="text-xs text-gray-500">
                  For multiple accepted answers, separate them with commas.
                </p>
              </div>
            )}
            
            <div className="space-y-2">
              <Label htmlFor="marks">Marks for this question</Label>
              <Input
                id="marks"
                name="marks"
                type="number"
                min="1"
                value={newQuestion.marks}
                onChange={e => setNewQuestion({ ...newQuestion, marks: Number(e.target.value) })}
                required
              />
            </div>
            
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsQuestionDialogOpen(false)} type="button">
                Cancel
              </Button>
              <Button type="submit">Add Question</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
      
      {/* Delete Confirmation Dialog */}
      <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Exam</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this exam? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDeleteDialogOpen(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleDeleteExam}>
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      
      {/* Exam Preview Dialog */}
      <Dialog open={isExamPreviewOpen} onOpenChange={setIsExamPreviewOpen}>
        <DialogContent className="sm:max-w-[700px]">
          <DialogHeader>
            <DialogTitle>Exam Preview</DialogTitle>
            <DialogDescription>
              This is how students will see your exam.
            </DialogDescription>
          </DialogHeader>
          
          {currentExam && (
            <div className="space-y-6 max-h-[60vh] overflow-y-auto pr-2">
              <div className="flex justify-between items-center bg-gray-50 p-4 rounded-md">
                <div>
                  <h3 className="font-semibold">{currentExam.title}</h3>
                  <p className="text-sm text-gray-500">{currentExam.courseName}</p>
                </div>
                <div className="flex items-center">
                  <Clock className="h-4 w-4 text-gray-500 mr-1" />
                  <span className="text-sm">{currentExam.timeLimit} minutes</span>
                </div>
              </div>
              
              {currentExam.requiresProctoring && (
                <div className="bg-yellow-50 border border-yellow-100 p-4 rounded-md flex items-center">
                  <VideoOff className="h-5 w-5 text-yellow-500 mr-3" />
                  <div>
                    <h4 className="font-medium text-yellow-700">Proctoring Required</h4>
                    <p className="text-sm text-yellow-600">
                      You must enable your camera and share your entire screen during this exam.
                    </p>
                  </div>
                </div>
              )}
              
              <div className="space-y-8">
                {currentExam.questions.map((question, index) => (
                  <div key={question.id} className="border p-4 rounded-md">
                    <h4 className="font-medium mb-3">
                      {index + 1}. {question.question}
                    </h4>
                    
                    {question.type === 'multiple-choice' && question.options && (
                      <div className="space-y-2 ml-2">
                        {question.options.map((option, optIndex) => (
                          <div key={optIndex} className="flex items-center space-x-2">
                            <div className="h-5 w-5 border rounded-full flex items-center justify-center">
                              {String.fromCharCode(65 + optIndex)}
                            </div>
                            <span>{option}</span>
                          </div>
                        ))}
                      </div>
                    )}
                    
                    {question.type === 'true-false' && (
                      <div className="flex space-x-4 ml-2">
                        <div className="flex items-center space-x-2">
                          <div className="h-5 w-5 border rounded flex items-center justify-center">
                          </div>
                          <span>True</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <div className="h-5 w-5 border rounded flex items-center justify-center">
                          </div>
                          <span>False</span>
                        </div>
                      </div>
                    )}
                    
                    {question.type === 'short-answer' && (
                      <div className="ml-2">
                        <Textarea 
                          placeholder="Type your answer here" 
                          className="mt-2" 
                          disabled 
                        />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
          
          <DialogFooter>
            <Button onClick={() => setIsExamPreviewOpen(false)}>Close</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      
      {/* Results Dialog */}
      <Dialog open={isResultsDialogOpen} onOpenChange={setIsResultsDialogOpen}>
        <DialogContent className="sm:max-w-[700px]">
          <DialogHeader>
            <DialogTitle>Results for: {resultsExamTitle}</DialogTitle>
          </DialogHeader>
          {resultsLoading ? (
            <div className="text-center py-8">Loading...</div>
          ) : examResults.length === 0 ? (
            <div className="text-center py-8 text-gray-500">No results found.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr>
                    <th className="px-4 py-2 text-left">Student</th>
                    <th className="px-4 py-2 text-left">Email</th>
                    <th className="px-4 py-2 text-left">Score</th>
                    <th className="px-4 py-2 text-left">Passed</th>
                    <th className="px-4 py-2 text-left">Submitted At</th>
                  </tr>
                </thead>
                <tbody>
                  {examResults.map((result) => (
                    <tr key={result.attemptId}>
                      <td className="px-4 py-2">{result.student?.name || result.student?.id}</td>
                      <td className="px-4 py-2">{result.student?.email}</td>
                      <td className="px-4 py-2">{result.score} / {result.totalMarks}</td>
                      <td className="px-4 py-2">
                        {result.passed ? (
                          <span className="text-green-600 font-semibold">Yes</span>
                        ) : (
                          <span className="text-red-600 font-semibold">No</span>
                        )}
                      </td>
                      <td className="px-4 py-2">{result.submittedAt ? new Date(result.submittedAt).toLocaleString() : '-'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          <DialogFooter>
            <Button onClick={() => setIsResultsDialogOpen(false)}>Close</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
};

export default ExamCreatorPage;
