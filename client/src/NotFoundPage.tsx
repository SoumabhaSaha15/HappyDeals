import React from 'react';
import { RiErrorWarningLine, RiHome5Line, RiArrowLeftLine, RiSearchLine } from 'react-icons/ri';
import { FiAlertCircle } from 'react-icons/fi';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useNavigate } from '@tanstack/react-router';

export default function NotFound() {
  const [searchQuery, setSearchQuery] = React.useState('');
  const navigate = useNavigate();
  const handleSearch = (e: React.SubmitEvent) => {
    e.preventDefault();
    // Handle search logic here
    console.log('Searching for:', searchQuery);
  };

  const suggestions = [
    { label: 'Home', icon: <RiHome5Line className="w-4 h-4" />, path: '/' },
    { label: 'Go Back', icon: <RiArrowLeftLine className="w-4 h-4" />, action: () => window.history.back() },
  ];

  return (
    <div className="min-h-screen bg-linear-to-br from-neutral-50 to-neutral-100 dark:from-neutral-950 dark:to-black flex items-center justify-center p-4">
      <div className="max-w-2xl w-full text-center space-y-8">
        {/* Error Icon and Code */}
        <div className="relative">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-64 h-64 bg-linear-to-br from-blue-400/20 to-purple-600/20 rounded-full blur-3xl"></div>
          </div>
          <div className="relative">
            <FiAlertCircle className="w-24 h-24 mx-auto text-neutral-400 dark:text-neutral-600 mb-4" />
            <h1 className="text-9xl font-bold bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              404
            </h1>
          </div>
        </div>

        {/* Message */}
        <div className="space-y-3">
          <div className="flex items-center justify-center gap-2 text-amber-600 dark:text-amber-500">
            <RiErrorWarningLine className="w-5 h-5" />
            <h2 className="text-2xl font-semibold">Page Not Found</h2>
          </div>
          <p className="text-neutral-600 dark:text-neutral-400 text-lg max-w-md mx-auto">
            Oops! The page you're looking for seems to have wandered off into the digital void.
          </p>
        </div>

        {/* Search Bar */}
        <form onSubmit={handleSearch} className="max-w-md mx-auto">
          <div className="relative">
            <RiSearchLine className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
            <Input
              type="text"
              placeholder="Search for what you need..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-12 bg-white dark:bg-neutral-900 border-neutral-200 dark:border-neutral-800"
            />
          </div>
        </form>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-3 justify-center">
          {suggestions.map((suggestion, index) => (
            <Button
              key={index}
              variant="outline"
              size="lg"
              onClick={suggestion.action || (() => navigate({ to: suggestion.path }))}
              className="gap-2 bg-white dark:bg-neutral-900 hover:bg-neutral-50 dark:hover:bg-neutral-800"
            >
              {suggestion.icon}
              {suggestion.label}
            </Button>
          ))}
        </div>

        {/* Additional Help Text */}
        <p className="text-sm text-neutral-500 dark:text-neutral-500">
          Error Code: 404 • Page Not Found
        </p>
      </div>
    </div>
  );
}