
import React, { useState } from 'react';
import { MainLayout } from '@/components/layouts/MainLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, Download, BookOpen } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';

// Sample ebook data
const mockEbooks = [
  {
    id: 'ebook-001',
    title: 'Fundamentals of Network Security',
    author: 'Dr. Sarah Johnson',
    description: 'A comprehensive guide to network security principles, protocols, and best practices.',
    coverImage: 'https://ui-avatars.com/api/?name=Network+Security&background=5E17EB&color=fff&size=220&font-size=0.33',
    downloadUrl: '#',
    category: 'Network Security',
    isPopular: true
  },
  {
    id: 'ebook-002',
    title: 'Advanced Penetration Testing',
    author: 'Michael Chen',
    description: 'Learn advanced techniques for ethical hacking and penetration testing.',
    coverImage: 'https://ui-avatars.com/api/?name=Penetration+Testing&background=5E17EB&color=fff&size=220&font-size=0.33',
    downloadUrl: '#',
    category: 'Ethical Hacking',
    isPopular: true
  },
  {
    id: 'ebook-003',
    title: 'Cloud Security Architecture',
    author: 'Emily Rodriguez',
    description: 'Design and implement secure cloud infrastructure across multiple platforms.',
    coverImage: 'https://ui-avatars.com/api/?name=Cloud+Security&background=5E17EB&color=fff&size=220&font-size=0.33',
    downloadUrl: '#',
    category: 'Cloud Security',
    isPopular: false
  },
  {
    id: 'ebook-004',
    title: 'Introduction to Cryptography',
    author: 'Dr. Robert Williams',
    description: 'Learn the principles of modern cryptography and encryption techniques.',
    coverImage: 'https://ui-avatars.com/api/?name=Cryptography&background=5E17EB&color=fff&size=220&font-size=0.33',
    downloadUrl: '#',
    category: 'Cryptography',
    isPopular: false
  },
  {
    id: 'ebook-005',
    title: 'Cybersecurity Compliance Frameworks',
    author: 'Jennifer Adams',
    description: 'A detailed guide to global cybersecurity compliance standards and frameworks.',
    coverImage: 'https://ui-avatars.com/api/?name=Compliance&background=5E17EB&color=fff&size=220&font-size=0.33',
    downloadUrl: '#',
    category: 'Compliance',
    isPopular: true
  },
  {
    id: 'ebook-006',
    title: 'Incident Response Playbook',
    author: 'Daniel Kim',
    description: 'Step-by-step guidelines for effective incident detection and response.',
    coverImage: 'https://ui-avatars.com/api/?name=Incident+Response&background=5E17EB&color=fff&size=220&font-size=0.33',
    downloadUrl: '#',
    category: 'Incident Response',
    isPopular: false
  }
];

const EbooksPage = () => {
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  
  // Extract unique categories
  const categories = Array.from(new Set(mockEbooks.map(ebook => ebook.category)));
  
  // Filter ebooks based on search and category
  const filteredEbooks = mockEbooks.filter(ebook => {
    const matchesSearch = 
      ebook.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      ebook.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ebook.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = !selectedCategory || ebook.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });
  
  const handleDownload = (id: string) => {
    console.log(`Downloading ebook with ID: ${id}`);
    // In a real app, this would trigger a download or redirect to a download page
  };

  return (
    <MainLayout>
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Cybersecurity Ebooks</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Expand your cybersecurity knowledge with our collection of expert-authored ebooks
          </p>
        </div>
        
        {/* Search and Filter */}
        <div className="max-w-3xl mx-auto mb-8">
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <Input
              type="text"
              placeholder="Search ebooks by title, author, or keywords..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          
          <div className="flex flex-wrap gap-2">
            <Button
              variant={!selectedCategory ? "default" : "outline"}
              onClick={() => setSelectedCategory(null)}
              size="sm"
            >
              All Categories
            </Button>
            {categories.map(category => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                onClick={() => setSelectedCategory(category)}
                size="sm"
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
        
        {/* Ebooks Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredEbooks.length > 0 ? (
            filteredEbooks.map(ebook => (
              <div 
                key={ebook.id} 
                className="bg-white rounded-lg overflow-hidden shadow-sm border border-gray-100 transition-all hover:shadow-md"
              >
                <div className="relative h-48 bg-gray-100">
                  <img 
                    src={ebook.coverImage} 
                    alt={ebook.title}
                    className="w-full h-full object-cover"
                  />
                  {ebook.isPopular && (
                    <div className="absolute top-2 right-2 bg-accardme-purple text-white px-2 py-1 rounded text-xs">
                      Popular
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <div className="text-sm text-accardme-purple mb-2">{ebook.category}</div>
                  <h3 className="font-semibold text-lg mb-2 line-clamp-2">{ebook.title}</h3>
                  <p className="text-gray-500 text-sm mb-2">By {ebook.author}</p>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-3">{ebook.description}</p>
                  <div className="flex justify-between items-center">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex items-center gap-1"
                      onClick={() => {}}
                    >
                      <BookOpen className="h-4 w-4" />
                      Preview
                    </Button>
                    <Button
                      size="sm"
                      className="flex items-center gap-1"
                      onClick={() => handleDownload(ebook.id)}
                    >
                      <Download className="h-4 w-4" />
                      Download
                    </Button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-3 text-center py-12">
              <h3 className="text-xl font-semibold mb-2">No ebooks found</h3>
              <p className="text-gray-600 mb-4">Try adjusting your search or filter criteria</p>
              <Button 
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory(null);
                }}
              >
                Clear Search
              </Button>
            </div>
          )}
        </div>
        
        {/* CTA for students */}
        {user?.role === 'student' && (
          <div className="mt-12 bg-accardme-purple-lighter rounded-xl p-8 text-center">
            <h3 className="text-xl font-semibold mb-3">Want unlimited access to all premium ebooks?</h3>
            <p className="text-gray-600 mb-4 max-w-2xl mx-auto">
              Enroll in our premium courses to get unlimited access to our entire library of cybersecurity ebooks and resources.
            </p>
            <Button>
              View Premium Courses
            </Button>
          </div>
        )}
        
        {/* CTA for non-logged in users */}
        {!user && (
          <div className="mt-12 bg-accardme-purple-lighter rounded-xl p-8 text-center">
            <h3 className="text-xl font-semibold mb-3">Get Access to Premium Ebooks</h3>
            <p className="text-gray-600 mb-4 max-w-2xl mx-auto">
              Sign up for a free account to download basic ebooks or enroll in our courses for unlimited access to premium content.
            </p>
            <div className="flex justify-center gap-4">
              <Button variant="outline" onClick={() => window.location.href = '/signup'}>
                Sign Up Free
              </Button>
              <Button onClick={() => window.location.href = '/courses'}>
                Browse Courses
              </Button>
            </div>
          </div>
        )}
      </div>
    </MainLayout>
  );
};

export default EbooksPage;
