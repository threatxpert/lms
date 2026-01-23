
import React, { useState, useEffect } from 'react';
import { DashboardLayout } from '@/components/layouts/DashboardLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, Download, Award, Calendar, Share2, ExternalLink } from 'lucide-react';
import { Certificate } from '@/types';
import { toast } from '@/components/ui/sonner';
import { useAuth } from '@/contexts/AuthContext';

const CertificatesPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [loading, setLoading] = useState(true);
  const { authState } = useAuth();

  // Fetch certificates from API
  useEffect(() => {
    const fetchCertificates = async () => {
      try {
        setLoading(true);
        const token = localStorage.getItem('token');
        if (!token) {
          toast.error('Please login to view certificates');
          return;
        }

        const response = await fetch('https://lms.threatexpert.cloud//api/student/certificates', {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          if (response.status === 401) {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            toast.error('Session expired. Please login again.');
            window.location.href = '/login';
            return;
          }
          throw new Error('Failed to fetch certificates');
        }

        const data = await response.json();
        if (data.success && data.data?.certificates) {
          setCertificates(data.data.certificates);
        } else {
          setCertificates([]);
        }
      } catch (error: any) {
        console.error('Error fetching certificates:', error);
        toast.error(error.message || 'Failed to load certificates');
        setCertificates([]);
      } finally {
        setLoading(false);
      }
    };

    fetchCertificates();
  }, []);

  // Filter certificates based on search query
  const filteredCertificates = certificates.filter(certificate => 
    certificate.courseName.toLowerCase().includes(searchQuery.toLowerCase())
  );
  
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    });
  };
  
  
  const handleShare = (verificationId: string) => {
    const verificationUrl = `${window.location.origin}/verify-certificate/${verificationId}`;
    navigator.clipboard.writeText(verificationUrl).then(() => {
      toast.success("Certificate verification link copied to clipboard");
    }).catch(() => {
      toast.error("Failed to copy link");
    });
  };
  
  const handleVerify = (verificationId: string) => {
    const verificationUrl = `${window.location.origin}/verify-certificate/${verificationId}`;
    window.open(verificationUrl, '_blank');
  };

  const handleDownload = async (certificate: Certificate) => {
    try {
      // Create a simple certificate HTML
      const certificateHtml = `
        <!DOCTYPE html>
        <html>
        <head>
          <title>Certificate - ${certificate.courseName}</title>
          <style>
            body {
              font-family: 'Georgia', serif;
              display: flex;
              justify-content: center;
              align-items: center;
              min-height: 100vh;
              margin: 0;
              background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            }
            .certificate {
              background: white;
              padding: 60px;
              border: 10px solid #5E17EB;
              box-shadow: 0 10px 50px rgba(0,0,0,0.3);
              text-align: center;
              max-width: 800px;
            }
            h1 { color: #5E17EB; margin-bottom: 20px; }
            h2 { color: #333; margin: 20px 0; }
            p { color: #666; font-size: 18px; margin: 10px 0; }
            .verification { margin-top: 30px; font-size: 12px; color: #999; }
          </style>
        </head>
        <body>
          <div class="certificate">
            <h1>CERTIFICATE OF COMPLETION</h1>
            <p>This is to certify that</p>
            <h2>${certificate.studentName}</h2>
            <p>has successfully completed the course</p>
            <h2>${certificate.courseName}</h2>
            <p>on ${formatDate(certificate.completionDate)}</p>
            <div class="verification">
              Verification ID: ${certificate.verificationId}
            </div>
          </div>
        </body>
        </html>
      `;

      // Create blob and download
      const blob = new Blob([certificateHtml], { type: 'text/html' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `Certificate-${certificate.courseName.replace(/\s+/g, '-')}.html`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      
      toast.success("Certificate downloaded successfully");
    } catch (error) {
      console.error('Error downloading certificate:', error);
      toast.error("Failed to download certificate");
    }
  };

  return (
    <DashboardLayout>
      <div>
        <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold">Your Certificates</h1>
            <p className="text-gray-600">View and download your earned certificates</p>
          </div>
          <div className="relative w-full md:w-64">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Search certificates..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
          </div>
        </div>
        
        {loading ? (
          <div className="text-center bg-white rounded-lg shadow-sm p-12 border border-gray-100">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accardme-purple mx-auto mb-4"></div>
            <p className="text-gray-600">Loading certificates...</p>
          </div>
        ) : filteredCertificates.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCertificates.map(certificate => (
              <div
                key={certificate.id}
                className="bg-white rounded-lg shadow-sm overflow-hidden border border-gray-100"
              >
                <div className="p-4 bg-gradient-to-r from-accardme-purple to-accardme-purple-dark flex items-center justify-between">
                  <div className="text-white">
                    <h3 className="font-medium">Certificate of Completion</h3>
                  </div>
                  <Award className="h-6 w-6 text-white" />
                </div>
                
                <div className="p-6 border-b border-gray-100">
                  <h3 className="font-semibold text-lg mb-1">{certificate.courseName}</h3>
                  <div className="flex items-center gap-1 text-sm text-gray-600">
                    <Calendar className="h-4 w-4" />
                    <span>Issued on {formatDate(certificate.completionDate)}</span>
                  </div>
                </div>
                
                <div className="p-6 bg-gray-50">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-xs text-gray-500">VERIFICATION ID</p>
                      <p className="text-sm font-mono">{certificate.verificationId}</p>
                    </div>
                    <div className="flex gap-2">
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="flex items-center gap-1"
                        onClick={() => handleShare(certificate.verificationId)}
                      >
                        <Share2 className="h-4 w-4" />
                        <span className="hidden md:inline">Share</span>
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="flex items-center gap-1"
                        onClick={() => handleVerify(certificate.verificationId)}
                      >
                        <ExternalLink className="h-4 w-4" />
                        <span className="hidden md:inline">Verify</span>
                      </Button>
                      <Button 
                        size="sm" 
                        className="flex items-center gap-1"
                        onClick={() => handleDownload(certificate)}
                      >
                        <Download className="h-4 w-4" />
                        <span className="hidden md:inline">Download</span>
                      </Button>
                    </div>
                  </div>
                </div>
                
                {/* Certificate Preview (just a placeholder) */}
                <div className="p-6 flex justify-center">
                  <div className="relative w-full aspect-[4/3] border border-dashed border-gray-300 rounded-lg bg-gray-50 flex items-center justify-center">
                    <div className="text-center p-4">
                      <Award className="h-12 w-12 text-accardme-purple mx-auto mb-2" />
                      <div className="space-y-1">
                        <p className="text-sm font-medium">Certificate of Completion</p>
                        <p className="text-xs text-gray-600">{certificate.courseName}</p>
                        <p className="text-xs text-gray-500">Awarded to {certificate.studentName}</p>
                        <p className="text-xs text-gray-500">{formatDate(certificate.completionDate)}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center bg-white rounded-lg shadow-sm p-12 border border-gray-100">
            <Award className="h-12 w-12 mx-auto text-gray-400 mb-4" />
            <h3 className="text-xl font-semibold mb-2">No Certificates Found</h3>
            <p className="text-gray-600 mb-4">
              {searchQuery 
                ? "No certificates match your search criteria."
                : "You haven't earned any certificates yet. Complete courses to earn certificates."}
            </p>
            <div className="flex justify-center gap-4">
              {searchQuery && (
                <Button 
                  variant="outline" 
                  onClick={() => setSearchQuery('')}
                >
                  Clear Search
                </Button>
              )}
              {!searchQuery && (
                <Button onClick={() => window.location.href = '/courses'}>
                  Browse Courses
                </Button>
              )}
            </div>
          </div>
        )}
        
        <div className="mt-8 bg-accardme-purple-lighter p-6 rounded-lg">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div>
              <h3 className="text-lg font-semibold mb-2">Earn More Certifications</h3>
              <p className="text-gray-600 mb-4 md:mb-0">
                Expand your skills and knowledge by enrolling in more courses and earning industry-recognized certificates.
              </p>
            </div>
            <Button onClick={() => window.location.href = '/courses'}>
              Explore Courses
            </Button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default CertificatesPage;
