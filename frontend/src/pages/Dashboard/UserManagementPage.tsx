import { useState, useEffect } from 'react';
import { DashboardLayout } from '@/components/layouts/DashboardLayout';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { toast } from '@/components/ui/sonner';
import { Badge } from '@/components/ui/badge';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  MoreVertical,
  UserPlus,
  Ban,
  Check,
  Trash2,
} from 'lucide-react';

const API_BASE = 'https://lms.threatexpert.cloud//api/admin';

// =====================
// Types
// =====================

type User = {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'educator' | 'student';
  createdAt: string;
  updatedAt: string;
  isApproved?: boolean;
  lastLogin?: string;
};

// =====================
// Component
// =====================

const UserManagementPage = () => {
  const navigate = useNavigate();
  // ─────────── Dialog State ────────────
  const [isAddUserOpen, setIsAddUserOpen] = useState(false);
  const [newUser, setNewUser] = useState({
    name: '',
    email: '',
    password: '',
    role: 'student',
  });

  // ─────────── Filters / Table State ────────────
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRole, setSelectedRole] = useState<string | undefined>();
  const [selectedStatus, setSelectedStatus] = useState<string | undefined>();
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [userToDelete, setUserToDelete] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const usersPerPage = 5;

  const getToken = () => localStorage.getItem('token');

  // ─────────── Initial Fetch ────────────
  useEffect(() => {
    fetchUsers();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function fetchUsers() {
    setLoading(true);
    setError(null);
    try {
      const token = getToken();
      if (!token) throw new Error('Authentication token missing');

      const res = await fetch(`${API_BASE}/users`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!res.ok) {
        if (res.status === 401) {
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          toast.error('Session expired. Please login again.');
          navigate('/login');
          return;
        }
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.message || 'Failed to fetch users');
      }

      const response = await res.json();
      setUsers(response.data?.users || []);
    } catch (err: any) {
      setError(err.message || 'Something went wrong');
      toast.error(err.message || 'Failed to load users');
    } finally {
      setLoading(false);
    }
  }

  // ─────────── Add User ────────────

  async function handleAddUser() {
    try {
      const { name, email, password } = newUser;
      if (!name || !email || !password) {
        toast.error('Please fill in all required fields');
        return;
      }
      const token = getToken();
      if (!token) throw new Error('Authentication token missing');

      const res = await fetch(`https://lms.threatexpert.cloud//api/auth/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(newUser),
      });

      if (!res.ok) {
        if (res.status === 401) {
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          toast.error('Session expired. Please login again.');
          navigate('/login');
          return;
        }
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.message || 'Failed to add user');
      }

      const createdUser = await res.json();
      toast.success('User added successfully');
      fetchUsers(); // Refresh the list to get the new user

      setIsAddUserOpen(false);
      setNewUser({ name: '', email: '', password: '', role: 'student' });
    } catch (err: any) {
      toast.error(err.message || 'Error adding user');
    }
  }

  // ─────────── Table Helpers ────────────

  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRole = !selectedRole || user.role === selectedRole;
    const matchesStatus = !selectedStatus || 
      (selectedStatus === 'approved' && user.isApproved === true) ||
      (selectedStatus === 'pending' && user.isApproved !== true);
    return matchesSearch && matchesRole && matchesStatus;
  });

  const totalPages = Math.max(1, Math.ceil(filteredUsers.length / usersPerPage));
  const paginatedUsers = filteredUsers.slice(
    (currentPage - 1) * usersPerPage,
    currentPage * usersPerPage
  );

  useEffect(() => {
    if (currentPage > totalPages) setCurrentPage(1);
  }, [totalPages, currentPage]);

  // ─────────── Status / Approval ────────────

  async function handleStatusChange(
    userId: string,
    newStatus: boolean
  ) {
    try {
      const token = getToken();
      if (!token) throw new Error('Authentication token missing');
      const res = await fetch(`${API_BASE}/users/${userId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ isApproved: newStatus }),
      });
      if (!res.ok) {
        if (res.status === 401) {
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          toast.error('Session expired. Please login again.');
          navigate('/login');
          return;
        }
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.message || 'Failed to update user status');
      }
      const response = await res.json();
      setUsers((prev) =>
        prev.map((user) =>
          user.id === userId ? { ...user, isApproved: newStatus } : user
        )
      );
      toast.success(`User ${newStatus ? 'approved' : 'rejected'} successfully`);
      fetchUsers(); // Refresh the list
    } catch (err: any) {
      toast.error(err.message || 'Error updating status');
    }
  }

  async function handleEducatorApproval(userId: string, approve: boolean) {
    try {
      const token = getToken();
      if (!token) throw new Error('Authentication token missing');
      const res = await fetch(`${API_BASE}/educators/${userId}/approve`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ approved: approve }),
      });
      if (!res.ok) {
        if (res.status === 401) {
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          toast.error('Session expired. Please login again.');
          navigate('/login');
          return;
        }
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.message || 'Failed to update approval');
      }
      setUsers((prev) =>
        prev.map((user) =>
          user.id === userId
            ? { ...user, isApproved: approve }
            : user
        )
      );
      toast.success(`Educator ${approve ? 'approved' : 'rejected'}`);
      fetchUsers(); // Refresh the list
    } catch (err: any) {
      toast.error(err.message || 'Error approving educator');
    }
  }

  // ─────────── Delete User ────────────

  const handleDeleteUser = async () => {
    if (!userToDelete) return;
    try {
      const token = getToken();
      if (!token) throw new Error('Authentication token missing');
      const res = await fetch(`${API_BASE}/users/${userToDelete}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (!res.ok) {
        if (res.status === 401) {
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          toast.error('Session expired. Please login again.');
          navigate('/login');
          return;
        }
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.message || 'Failed to delete user');
      }
      setUsers((prev) => prev.filter((user) => user.id !== userToDelete));
      toast.success('User deleted successfully');
    } catch (err: any) {
      toast.error(err.message || 'Error deleting user');
    } finally {
      setIsDeleteDialogOpen(false);
      setUserToDelete(null);
    }
  };

  // ─────────── Utils ────────────

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }).format(date);
  };

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedRole(undefined);
    setSelectedStatus(undefined);
    setCurrentPage(1);
  };

  // =====================
  // JSX
  // =====================

  return (
    <DashboardLayout>
      <div className="container mx-auto px-4">
        {/* Top Bar */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl font-bold">User Management</h1>
            <p className="text-gray-500">Manage all users on the platform</p>
          </div>
          <Button
            onClick={() => setIsAddUserOpen(true)}
            className="bg-accardme-purple hover:bg-accardme-purple-dark"
          >
            <UserPlus className="mr-2 h-4 w-4" />
            Add User
          </Button>
        </div>

        {/* Add User Dialog */}
        <Dialog open={isAddUserOpen} onOpenChange={setIsAddUserOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New User</DialogTitle>
            </DialogHeader>

            <div className="space-y-4 py-2">
              <Input
                placeholder="Full Name"
                value={newUser.name}
                onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
              />
              <Input
                placeholder="Email"
                type="email"
                value={newUser.email}
                onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
              />
              <Input
                placeholder="Password"
                type="password"
                value={newUser.password}
                onChange={(e) =>
                  setNewUser({ ...newUser, password: e.target.value })
                }
              />
              <Select
                value={newUser.role}
                onValueChange={(val) => setNewUser({ ...newUser, role: val })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select Role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="student">Student</SelectItem>
                  <SelectItem value="educator">Educator</SelectItem>
                  <SelectItem value="admin">Admin</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <DialogFooter>
              <Button variant="ghost" onClick={() => setIsAddUserOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleAddUser} className="bg-accardme-purple">
                Add User
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Filters */}
        <div className="bg-white p-4 rounded-lg shadow-sm mb-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                type="text"
                placeholder="Search by name or email..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                className="pl-9"
              />
            </div>

            <Select
              value={selectedRole}
              onValueChange={(val) => {
                setSelectedRole(val);
                setCurrentPage(1);
              }}
            >
              <SelectTrigger>
                <SelectValue placeholder="Filter by role" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="student">Students</SelectItem>
                <SelectItem value="educator">Educators</SelectItem>
                <SelectItem value="admin">Admins</SelectItem>
              </SelectContent>
            </Select>

            <Select
              value={selectedStatus || 'all'}
              onValueChange={(val) => {
                setSelectedStatus(val === 'all' ? undefined : val);
                setCurrentPage(1);
              }}
            >
              <SelectTrigger>
                <SelectValue placeholder="Filter by approval status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="approved">Approved</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button variant="outline" onClick={clearFilters}>
            Clear Filters
          </Button>
        </div>

        {/* Users Table */}
        <div className="overflow-x-auto bg-white rounded-lg shadow-sm">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Last Login</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginatedUsers.length > 0 ? (
                paginatedUsers.map((user) => (
                  <TableRow key={user.id}>
                    <TableCell>{user.name}</TableCell>
                    <TableCell>{user.email}</TableCell>
                    <TableCell className="capitalize">{user.role}</TableCell>
                    <TableCell>
                      <Badge
                        variant={user.isApproved === true ? 'default' : 'destructive'}
                      >
                        {user.isApproved === true ? 'Approved' : 'Pending'}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {user.lastLogin
                        ? formatDate(user.lastLogin)
                        : user.createdAt
                        ? formatDate(user.createdAt)
                        : 'N/A'}
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreVertical className="w-4 h-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Actions</DropdownMenuLabel>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem
                            onClick={() =>
                              handleStatusChange(
                                user.id,
                                !user.isApproved
                              )
                            }
                          >
                            {user.isApproved === false ? (
                              <>
                                <Check className="w-4 h-4 mr-2" /> Approve User
                              </>
                            ) : (
                              <>
                                <Ban className="w-4 h-4 mr-2" /> Reject User
                              </>
                            )}
                          </DropdownMenuItem>

                          {user.role === 'educator' && (
                            <>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem
                                onClick={() => handleEducatorApproval(user.id, true)}
                              >
                                <Check className="w-4 h-4 mr-2" /> Approve Educator
                              </DropdownMenuItem>
                              <DropdownMenuItem
                                onClick={() => handleEducatorApproval(user.id, false)}
                              >
                                <Ban className="w-4 h-4 mr-2" /> Reject Educator
                              </DropdownMenuItem>
                            </>
                          )}

                          <DropdownMenuSeparator />
                          <DropdownMenuItem
                            className="text-red-600"
                            onClick={() => {
                              setUserToDelete(user.id);
                              setIsDeleteDialogOpen(true);
                            }}
                          >
                            <Trash2 className="w-4 h-4 mr-2" /> Delete User
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-6">
                    {loading ? 'Loading users...' : 'No users found.'}
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>

        {/* Pagination */}
        <div className="flex justify-between items-center mt-6">
          <div className="text-sm text-gray-600">
            Showing{' '}
            {filteredUsers.length === 0
              ? 0
              : `${(currentPage - 1) * usersPerPage + 1}-${Math.min(
                  currentPage * usersPerPage,
                  filteredUsers.length
                )}`}{' '}
            of {filteredUsers.length}
          </div>
          <div className="flex space-x-2">
            <Button
              variant="outline"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            >
              Previous
            </Button>
            <Button
              variant="outline"
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
            >
              Next
            </Button>
          </div>
        </div>

        {/* Delete Confirmation Dialog */}
        <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Delete User</DialogTitle>
            </DialogHeader>
            <p>Are you sure you want to delete this user? This action is irreversible.</p>
            <DialogFooter className="mt-4">
              <Button variant="ghost" onClick={() => setIsDeleteDialogOpen(false)}>
                Cancel
              </Button>
              <Button variant="destructive" onClick={handleDeleteUser}>
                Delete
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  );
};

export default UserManagementPage;
