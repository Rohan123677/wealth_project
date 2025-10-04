"use client";
import { SignUp, useAuth, useUser } from '@clerk/nextjs';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import RoboAdvisorForm from '@/components/Questionnaire/robo-advisor-form';

const Page = () => {
  const { isLoaded, isSignedIn } = useAuth();
  const { user } = useUser();
  const router = useRouter();
  const [showForm, setShowForm] = useState(false);
  const [authAttempted, setAuthAttempted] = useState(false);

  useEffect(() => {
    console.log('🔍 Sign-up Auth state changed:', {
      isLoaded,
      isSignedIn,
      userId: user?.id,
      userEmail: user?.primaryEmailAddress?.emailAddress,
      showForm,
      authAttempted
    });

    if (isLoaded && isSignedIn && user) {
      console.log('✅ User registered, showing form...');
      setAuthAttempted(true);
      // Show form immediately for better UX
      setShowForm(true);
    } else if (isLoaded && !isSignedIn) {
      console.log('❌ User not signed in, showing sign-up form');
      setShowForm(false);
      setAuthAttempted(false);
    }
  }, [isLoaded, isSignedIn, user]);

  const handleFormSubmit = () => {
    console.log('📝 Sign-up form submitted, navigating to dashboard...');
    // Navigate to dashboard after form submission
    router.push('/dashboard');
  };

  // Loading state
  if (!isLoaded) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading authentication...</p>
        </div>
      </div>
    );
  }

  // Show sign-up form if not authenticated
  if (!isSignedIn) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="w-full max-w-md">
          <SignUp
            appearance={{
              elements: {
                formButtonPrimary: 'bg-blue-600 hover:bg-blue-700',
                card: 'shadow-xl'
              }
            }}
          />
        </div>
      </div>
    );
  }

  // Show form immediately after authentication
  if (isSignedIn && user) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Welcome to Wealth Management!
            </h1>
            <p className="text-gray-600">
              Please complete this quick questionnaire to get personalized financial advice.
            </p>
            <p className="text-sm text-gray-500 mt-2">
              Welcome! {user.primaryEmailAddress?.emailAddress}
            </p>
          </div>
          <div>
            <RoboAdvisorForm onSubmit={handleFormSubmit} />
          </div>
        </div>
      </div>
    );
  }

  // Fallback state
  return (
    <div className="flex justify-center items-center min-h-screen">
      <div className="text-center">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
        <p className="text-gray-600">Setting up your personalized experience...</p>
      </div>
    </div>
  );
};

export default Page;
