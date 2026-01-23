import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import { useCart } from '@/contexts/CartContext';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Menu, X, User, LogOut, Settings, ShoppingCart, Trash2 } from 'lucide-react';
import { ScrollArea } from "@/components/ui/scroll-area";

export const Navbar: React.FC = () => {
  const { user, logout } = useAuth();
  const { cart, removeFromCart } = useCart();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const getInitials = (name?: string) => {
    if (!name || typeof name !== 'string') return 'U';
    return name
      .split(' ')
      .map(part => part[0])
      .join('')
      .toUpperCase();
  };

  const cartItemCount = cart.items.length;
  const formattedTotal = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(cart.finalTotal || 0);

  const handleCartClick = () => {
    navigate('/dashboard/cart');
    setIsMenuOpen(false);
  };

  const CartIcon = () => (
    <Popover>
      <PopoverTrigger asChild>
        <Button 
          variant="ghost" 
          className="relative p-2 hover:bg-accardme-purple-lighter"
        >
          <ShoppingCart className="h-6 w-6" />
          {cartItemCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
              {cartItemCount}
            </span>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80 p-0" align="end">
        <div className="p-4 border-b">
          <h3 className="font-semibold">Shopping Cart</h3>
          <p className="text-sm text-gray-500">{cartItemCount} items</p>
        </div>
        {cartItemCount > 0 ? (
          <>
            <ScrollArea className="h-[300px] p-4">
              {cart.items.map((item) => (
                <div key={item.courseId} className="flex items-center gap-3 mb-3 pb-3 border-b last:border-0">
                  {item.thumbnail && (
                    <img 
                      src={item.thumbnail} 
                      alt={item.title} 
                      className="w-12 h-12 object-cover rounded"
                    />
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{item.title}</p>
                    <p className="text-sm text-gray-500">
                      {new Intl.NumberFormat('en-IN', {
                        style: 'currency',
                        currency: 'INR',
                        maximumFractionDigits: 0,
                      }).format(item.price)}
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-red-500 hover:text-red-700 hover:bg-red-50 p-1"
                    onClick={() => removeFromCart(item.courseId)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </ScrollArea>
            <div className="p-4 border-t">
              <div className="flex justify-between items-center mb-4">
                <span className="font-semibold">Total:</span>
                <span className="font-semibold text-accardme-purple">{formattedTotal}</span>
              </div>
              <Button 
                className="w-full bg-accardme-purple hover:bg-accardme-purple-dark"
                onClick={handleCartClick}
              >
                View Cart
              </Button>
            </div>
          </>
        ) : (
          <div className="p-4 text-center">
            <p className="text-gray-500 mb-4">Your cart is empty</p>
            <Button 
              variant="outline" 
              className="w-full"
              onClick={() => navigate('/courses')}
            >
              Browse Courses
            </Button>
          </div>
        )}
      </PopoverContent>
    </Popover>
  );

  return (
    <header className="bg-white shadow-sm sticky top-0 z-30">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center">
          <img 
            src="/lovable-uploads/83c7b749-097f-4988-989c-9bcd7215993b.png" 
            alt="BodhBox" 
            className="h-10 w-10" 
          />
          <span className="ml-2 text-xl font-bold text-accardme-purple">BodhBox</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          <Link to="/" className="text-gray-700 hover:text-accardme-purple">Home</Link>
          <Link to="/courses" className="text-gray-700 hover:text-accardme-purple">Courses</Link>
          <Link to="/about" className="text-gray-700 hover:text-accardme-purple">About Us</Link>
          <Link to="/contact" className="text-gray-700 hover:text-accardme-purple">Contact</Link>
        </nav>

        {/* Auth Buttons or User Menu */}
        <div className="hidden md:flex items-center space-x-4">
          {/* Cart Icon for Desktop */}
          {user && <CartIcon />}

          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="flex items-center hover:bg-accardme-purple-lighter hover:text-accardme-purple">
                  <Avatar className="h-8 w-8 mr-2">
                    <AvatarImage src={user.profilePicture} />
                    <AvatarFallback className="bg-accardme-purple text-white">
                      {getInitials(user.name)}
                    </AvatarFallback>
                  </Avatar>
                  <span>{user.name}</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56 bg-white shadow-lg">
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => navigate('/dashboard')} className="cursor-pointer">
                  <User className="mr-2 h-4 w-4" />
                  <span>Dashboard</span>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => navigate('/dashboard/settings')} className="cursor-pointer">
                  <Settings className="mr-2 h-4 w-4" />
                  <span>Settings</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout} className="cursor-pointer text-red-500">
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Logout</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <>
              <Button variant="ghost" onClick={() => navigate('/login')}>
                Login
              </Button>
              <Button variant="default" onClick={() => navigate('/signup')} className="bg-accardme-purple hover:bg-accardme-purple-dark">
                Sign Up
              </Button>
            </>
          )}
        </div>

        {/* Mobile menu button */}
        <div className="md:hidden flex items-center space-x-2">
          {/* Cart Icon for Mobile */}
          {user && <CartIcon />}

          <button
            className="text-gray-700 focus:outline-none"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <div className="container mx-auto px-4 py-3">
            <nav className="flex flex-col space-y-4">
              <Link 
                to="/" 
                className="text-gray-700 hover:text-accardme-purple py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>
              <Link 
                to="/courses" 
                className="text-gray-700 hover:text-accardme-purple py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Courses
              </Link>
              <Link 
                to="/about" 
                className="text-gray-700 hover:text-accardme-purple py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                About Us
              </Link>
              <Link 
                to="/contact" 
                className="text-gray-700 hover:text-accardme-purple py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Contact
              </Link>
              
              <div className="border-t border-gray-200 pt-4">
                {user ? (
                  <>
                    <div className="flex items-center py-2">
                      <Avatar className="h-8 w-8 mr-2">
                        <AvatarImage src={user.profilePicture} />
                        <AvatarFallback className="bg-accardme-purple text-white">
                          {getInitials(user.name)}
                        </AvatarFallback>
                      </Avatar>
                      <span>{user.name}</span>
                    </div>
                    <Button 
                      variant="ghost" 
                      onClick={() => {
                        navigate('/dashboard');
                        setIsMenuOpen(false);
                      }}
                      className="w-full justify-start py-2"
                    >
                      <User className="mr-2 h-4 w-4" />
                      <span>Dashboard</span>
                    </Button>
                    <Button 
                      variant="ghost" 
                      onClick={handleLogout}
                      className="w-full justify-start py-2 text-red-500"
                    >
                      <LogOut className="mr-2 h-4 w-4" />
                      <span>Logout</span>
                    </Button>
                  </>
                ) : (
                  <div className="flex flex-col space-y-2">
                    <Button 
                      variant="ghost" 
                      onClick={() => {
                        navigate('/login');
                        setIsMenuOpen(false);
                      }}
                      className="w-full"
                    >
                      Login
                    </Button>
                    <Button 
                      variant="default" 
                      onClick={() => {
                        navigate('/signup');
                        setIsMenuOpen(false);
                      }}
                      className="w-full bg-accardme-purple hover:bg-accardme-purple-dark"
                    >
                      Sign Up
                    </Button>
                  </div>
                )}
              </div>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
};
