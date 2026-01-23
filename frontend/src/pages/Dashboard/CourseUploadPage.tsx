import { useState } from 'react';
import { DashboardLayout } from '@/components/layouts/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from '@/components/ui/label';
import { Upload, FileText, Video, Image, Plus, X } from 'lucide-react';
import { toast } from "@/components/ui/sonner";
import React from 'react';

const CourseUploadPage = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [duration, setDuration] = useState('');
  const [category, setCategory] = useState('');
  const [level, setLevel] = useState('');
  const [thumbnailFile, setThumbnailFile] = useState<File | null>(null);
  const [thumbnailPreview, setThumbnailPreview] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [videoLink, setVideoLink] = useState('');
  const [tags, setTags] = useState('');
  
  const handleThumbnailChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setThumbnailFile(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        setThumbnailPreview(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!title || !description || !price || !duration || !category || !level || !videoLink || !thumbnailFile) {
      toast.error("Please fill in all required fields");
      return;
    }

    setIsUploading(true);

    try {
      const formData = new FormData();
      formData.append('title', title);
      formData.append('description', description);
      formData.append('price', price);
      formData.append('duration', duration);
      formData.append('videoLink', videoLink);
      formData.append('level', level);
      formData.append('category', category);
      formData.append('tags', JSON.stringify(tags.split(',').map(tag => tag.trim()).filter(Boolean)));
      formData.append('thumbnail', thumbnailFile);

      const response = await fetch('https://lms.threatexpert.cloud//api/educator/courses', {
        method: 'POST',
        body: formData,
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token') || ''}`,
        },
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText || 'Upload failed');
      }

      toast.success("Course uploaded successfully!");
      // Clear form
      setTitle('');
      setDescription('');
      setPrice('');
      setDuration('');
      setCategory('');
      setLevel('');
      setVideoLink('');
      setTags('');
      setThumbnailFile(null);
      setThumbnailPreview(null);
    } catch (error: any) {
      toast.error("Failed to upload course. Please try again.");
      console.error("Upload error:", error);
    } finally {
      setIsUploading(false);
    }
  };
  
  return (
    <DashboardLayout>
      <div className="h-full p-5 max-w-7xl mx-auto pb-5">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Upload New Course</h1>
          <p className="text-gray-500 mt-1">Create and publish a new course for your students</p>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Course Details */}
            <Card className="bg-white shadow-sm border border-gray-200">
              <CardHeader className="border-b border-gray-100">
                <CardTitle className="text-lg font-semibold text-gray-900">Course Details</CardTitle>
                <CardDescription className="text-gray-500">
                  Basic information about your course
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6 pt-6">
                <div className="space-y-2">
                  <Label htmlFor="title" className="text-sm font-medium text-gray-700">Course Title <span className="text-red-500">*</span></Label>
                  <Input 
                    id="title"
                    placeholder="e.g., Web Security" 
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                    className="w-full"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="description" className="text-sm font-medium text-gray-700">Description <span className="text-red-500">*</span></Label>
                  <Textarea 
                    id="description"
                    placeholder="Learn how to secure web applications" 
                    rows={4}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    required
                    className="w-full resize-none"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="videoLink" className="text-sm font-medium text-gray-700">Video Link <span className="text-red-500">*</span></Label>
                  <Input 
                    id="videoLink"
                    placeholder="https://youtube.com/embed/abc123"
                    value={videoLink}
                    onChange={(e) => setVideoLink(e.target.value)}
                    required
                    className="w-full"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="tags" className="text-sm font-medium text-gray-700">Tags <span className="text-red-500">*</span></Label>
                  <Input 
                    id="tags"
                    placeholder='e.g., security, web, xss'
                    value={tags}
                    onChange={(e) => setTags(e.target.value)}
                    required
                    className="w-full"
                  />
                  <span className="text-xs text-gray-500">Comma separated</span>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="price" className="text-sm font-medium text-gray-700">Price (₹) <span className="text-red-500">*</span></Label>
                    <Input 
                      id="price"
                      type="text"
                      placeholder="e.g., 49.99" 
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                      required
                      className="w-full"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="duration" className="text-sm font-medium text-gray-700">Duration (hours) <span className="text-red-500">*</span></Label>
                    <Input 
                      id="duration"
                      type="number"
                      min="1"
                      placeholder="e.g., 40" 
                      value={duration}
                      onChange={(e) => setDuration(e.target.value)}
                      required
                      className="w-full"
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="category" className="text-sm font-medium text-gray-700">Category <span className="text-red-500">*</span></Label>
                    <Select value={category} onValueChange={setCategory} required>
                      <SelectTrigger id="category" className="w-full">
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Cybersecurity">Cybersecurity</SelectItem>
                        <SelectItem value="Networking">Networking</SelectItem>
                        <SelectItem value="Ethical Hacking">Ethical Hacking</SelectItem>
                        <SelectItem value="Cloud Security">Cloud Security</SelectItem>
                        <SelectItem value="Threat Intelligence">Threat Intelligence</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="level" className="text-sm font-medium text-gray-700">Level <span className="text-red-500">*</span></Label>
                    <Select value={level} onValueChange={setLevel} required>
                      <SelectTrigger id="level" className="w-full">
                        <SelectValue placeholder="Select level" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="beginner">Beginner</SelectItem>
                        <SelectItem value="intermediate">Intermediate</SelectItem>
                        <SelectItem value="advanced">Advanced</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            {/* Thumbnail Upload */}
            <Card className="bg-white shadow-sm border border-gray-200">
              <CardHeader className="border-b border-gray-100">
                <CardTitle className="text-lg font-semibold text-gray-900">Course Thumbnail</CardTitle>
                <CardDescription className="text-gray-500">
                  Upload an eye-catching thumbnail for your course
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-lg p-6 bg-gray-50 hover:bg-gray-100 transition-colors duration-200">
                  {thumbnailPreview ? (
                    <div className="relative w-full">
                      <img 
                        src={thumbnailPreview} 
                        alt="Thumbnail preview" 
                        className="mx-auto max-h-40 object-contain rounded"
                      />
                      <Button
                        variant="outline"
                        size="sm"
                        className="absolute top-2 right-2 h-8 w-8 p-0 hover:bg-red-50 hover:text-red-600 transition-colors duration-200"
                        onClick={() => {
                          setThumbnailPreview(null);
                          setThumbnailFile(null);
                        }}
                      >
                        <X className="h-4 w-4" />
                        <span className="sr-only">Remove thumbnail</span>
                      </Button>
                    </div>
                  ) : (
                    <div className="text-center">
                      <Image className="mx-auto h-12 w-12 text-gray-400" />
                      <div className="mt-4 flex flex-col items-center">
                        <p className="text-sm text-gray-500">
                          PNG, JPG, or GIF up to 5MB
                        </p>
                        <label
                          htmlFor="thumbnail-upload"
                          className="mt-2 cursor-pointer rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50 transition-colors duration-200"
                        >
                          Upload thumbnail
                        </label>
                        <input
                          id="thumbnail-upload"
                          type="file"
                          accept="image/png, image/jpeg, image/gif"
                          className="hidden"
                          onChange={handleThumbnailChange}
                        />
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
          
          <div className="flex justify-end">
            <Button 
              type="submit" 
              disabled={isUploading}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isUploading ? 'Uploading...' : 'Upload Course'}
            </Button>
          </div>
        </form>
      </div>
    </DashboardLayout>
  );
};

export default CourseUploadPage;