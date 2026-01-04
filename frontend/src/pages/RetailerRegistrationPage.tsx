import React, { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { useNavigate, Link } from 'react-router-dom';
import { retailerService } from '../services/retailer.service';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { CheckCircle } from 'lucide-react';

export const RetailerRegistrationPage: React.FC = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [completionStatus, setCompletionStatus] = useState<'form' | 'success'>('form');
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    name: '',
    businessName: '',
    businessType: '',
    registrationNumber: '',
    street: '',
    city: '',
    state: '',
    postalCode: '',
    country: '',
    contactName: '',
    contactEmail: '',
    contactPhone: '',
    taxId: '',
  });

  const totalSteps = 4;
  const steps = [
    { number: 1, title: 'Account', description: 'Create your login credentials' },
    { number: 2, title: 'Business', description: 'Tell us about your business' },
    { number: 3, title: 'Address', description: 'Your business location' },
    { number: 4, title: 'Contact', description: 'Primary contact information' },
  ];

  const registrationMutation = useMutation({
    mutationFn: retailerService.register,
    onSuccess: () => {
      setCompletionStatus('success');
    },
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validateStep = (step: number): boolean => {
    switch (step) {
      case 1:
        if (!formData.username || !formData.email || !formData.password || !formData.confirmPassword) {
          alert('Please fill in all required fields');
          return false;
        }
        if (formData.password !== formData.confirmPassword) {
          alert('Passwords do not match');
          return false;
        }
        if (formData.password.length < 8) {
          alert('Password must be at least 8 characters');
          return false;
        }
        return true;
      case 2:
        if (!formData.name || !formData.businessName || !formData.businessType) {
          alert('Please fill in all required fields');
          return false;
        }
        return true;
      case 3:
        if (!formData.city || !formData.country) {
          alert('Please fill in all required fields');
          return false;
        }
        return true;
      case 4:
        if (!formData.contactName || !formData.contactEmail || !formData.contactPhone) {
          alert('Please fill in all required fields');
          return false;
        }
        return true;
      default:
        return true;
    }
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep((prev) => Math.min(prev + 1, totalSteps));
    }
  };

  const handlePrevious = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateStep(currentStep)) {
      return;
    }

    const registrationData = {
      username: formData.username,
      email: formData.email,
      password: formData.password,
      name: formData.name,
      businessDetails: {
        businessName: formData.businessName,
        businessType: formData.businessType,
        registrationNumber: formData.registrationNumber,
        address: {
          street: formData.street,
          city: formData.city,
          state: formData.state,
          postalCode: formData.postalCode,
          country: formData.country,
        },
        contactPerson: {
          name: formData.contactName,
          email: formData.contactEmail,
          phone: formData.contactPhone,
        },
        taxId: formData.taxId,
      },
    };

    registrationMutation.mutate(registrationData);
  };

  if (completionStatus === 'success') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
        <Card className="w-full max-w-lg">
          <CardContent className="pt-6">
            <div className="text-center space-y-4">
              <div className="flex justify-center">
                <div className="rounded-full bg-green-100 p-3">
                  <CheckCircle className="h-12 w-12 text-green-600" />
                </div>
              </div>
              <h2 className="text-2xl font-bold">Registration Successful!</h2>
              <p className="text-muted-foreground">
                Thank you for registering with our Payment Gateway. Your application is currently under
                review.
              </p>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-left">
                <h3 className="font-semibold mb-2">What's Next?</h3>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  <li>• Our team will review your application</li>
                  <li>• You'll receive an email notification once approved</li>
                  <li>• After approval, you can login and start processing payments</li>
                </ul>
              </div>
              <Button onClick={() => navigate('/login')} className="w-full">
                Go to Login
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl">
        <CardHeader>
          <CardTitle className="text-2xl">Retailer Registration</CardTitle>
          <CardDescription>
            Complete the registration process to start accepting payments.
          </CardDescription>

          {/* Progress Indicator */}
          <div className="mt-6">
            <div className="flex items-center justify-between mb-2">
              {steps.map((step, index) => (
                <React.Fragment key={step.number}>
                  <div className="flex flex-col items-center">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                        currentStep >= step.number
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-200 text-gray-600'
                      }`}
                    >
                      {step.number}
                    </div>
                    <div className="mt-2 text-xs text-center">
                      <div className="font-medium">{step.title}</div>
                    </div>
                  </div>
                  {index < steps.length - 1 && (
                    <div
                      className={`flex-1 h-1 mx-2 ${
                        currentStep > step.number ? 'bg-blue-600' : 'bg-gray-200'
                      }`}
                    />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Step 1: Account Information */}
            {currentStep === 1 && (
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold mb-4">Account Information</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Create your login credentials for accessing the dashboard.
                  </p>
                </div>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Username *</label>
                    <Input
                      name="username"
                      value={formData.username}
                      onChange={handleChange}
                      required
                      disabled={registrationMutation.isPending}
                      placeholder="Choose a username"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Email *</label>
                    <Input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      disabled={registrationMutation.isPending}
                      placeholder="your.email@example.com"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Password *</label>
                    <Input
                      type="password"
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      required
                      minLength={8}
                      disabled={registrationMutation.isPending}
                      placeholder="At least 8 characters"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Confirm Password *</label>
                    <Input
                      type="password"
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      required
                      minLength={8}
                      disabled={registrationMutation.isPending}
                      placeholder="Re-enter your password"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Business Information */}
            {currentStep === 2 && (
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold mb-4">Business Information</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Tell us about your business and what you do.
                  </p>
                </div>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Retailer Name *</label>
                    <Input
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      disabled={registrationMutation.isPending}
                      placeholder="Your display name"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Business Name *</label>
                    <Input
                      name="businessName"
                      value={formData.businessName}
                      onChange={handleChange}
                      required
                      disabled={registrationMutation.isPending}
                      placeholder="Legal business name"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Business Type *</label>
                    <Input
                      name="businessType"
                      value={formData.businessType}
                      onChange={handleChange}
                      placeholder="e.g., E-commerce, Retail, Services"
                      required
                      disabled={registrationMutation.isPending}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Registration Number</label>
                    <Input
                      name="registrationNumber"
                      value={formData.registrationNumber}
                      onChange={handleChange}
                      disabled={registrationMutation.isPending}
                      placeholder="Business registration number (optional)"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Tax ID</label>
                    <Input
                      name="taxId"
                      value={formData.taxId}
                      onChange={handleChange}
                      disabled={registrationMutation.isPending}
                      placeholder="Tax identification number (optional)"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Business Address */}
            {currentStep === 3 && (
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold mb-4">Business Address</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Where is your business located?
                  </p>
                </div>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Street Address</label>
                    <Input
                      name="street"
                      value={formData.street}
                      onChange={handleChange}
                      disabled={registrationMutation.isPending}
                      placeholder="Street address (optional)"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">City *</label>
                      <Input
                        name="city"
                        value={formData.city}
                        onChange={handleChange}
                        required
                        disabled={registrationMutation.isPending}
                        placeholder="City"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">State/Province</label>
                      <Input
                        name="state"
                        value={formData.state}
                        onChange={handleChange}
                        disabled={registrationMutation.isPending}
                        placeholder="State (optional)"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Postal Code</label>
                      <Input
                        name="postalCode"
                        value={formData.postalCode}
                        onChange={handleChange}
                        disabled={registrationMutation.isPending}
                        placeholder="Postal code (optional)"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Country *</label>
                      <Input
                        name="country"
                        value={formData.country}
                        onChange={handleChange}
                        required
                        disabled={registrationMutation.isPending}
                        placeholder="Country"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 4: Contact Person */}
            {currentStep === 4 && (
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold mb-4">Contact Person</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Who should we contact regarding your account?
                  </p>
                </div>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Contact Name *</label>
                    <Input
                      name="contactName"
                      value={formData.contactName}
                      onChange={handleChange}
                      required
                      disabled={registrationMutation.isPending}
                      placeholder="Full name"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Contact Email *</label>
                    <Input
                      type="email"
                      name="contactEmail"
                      value={formData.contactEmail}
                      onChange={handleChange}
                      required
                      disabled={registrationMutation.isPending}
                      placeholder="contact@example.com"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Contact Phone *</label>
                    <Input
                      type="tel"
                      name="contactPhone"
                      value={formData.contactPhone}
                      onChange={handleChange}
                      required
                      disabled={registrationMutation.isPending}
                      placeholder="+1 (555) 000-0000"
                    />
                  </div>
                </div>
              </div>
            )}

            {registrationMutation.isError && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
                {(registrationMutation.error as any)?.response?.data?.message ||
                  'Registration failed. Please try again.'}
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex gap-4 pt-6 border-t">
              {currentStep > 1 && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={handlePrevious}
                  disabled={registrationMutation.isPending}
                  className="flex-1"
                >
                  Previous
                </Button>
              )}
              {currentStep < totalSteps ? (
                <Button
                  type="button"
                  onClick={handleNext}
                  disabled={registrationMutation.isPending}
                  className="flex-1"
                >
                  Next
                </Button>
              ) : (
                <Button
                  type="submit"
                  disabled={registrationMutation.isPending}
                  className="flex-1"
                >
                  {registrationMutation.isPending ? 'Submitting...' : 'Complete Registration'}
                </Button>
              )}
            </div>

            <p className="text-sm text-center text-muted-foreground">
              Already have an account?{' '}
              <Link to="/login" className="text-blue-600 hover:underline">
                Login here
              </Link>
            </p>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};
