'use client'
import { useState } from 'react';
import { issueCredential } from '@/services/api';
import { CredentialRequest, CredentialResponse,credentialSchema } from '@/types/credential';
import Link from 'next/link';
import * as z from 'zod';

const IssuePage = () => {
  const [formData, setFormData] = useState({
    holderName: '',
    holderEmail: '',
    issuerName: '',
    credentialType: '',
    expiresAt: ''
  });

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<CredentialResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {

    const { name, value } = e.target;
    setFieldErrors(prev=>({
      ...prev,
      [name]:''
    }))
    setFormData(prev => ({
      ...prev,
      [name]: name === 'expiresAt' ? value : value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);
    setFieldErrors({});

    try {
      // Convert form data for validation and set default expiry date
      const defaultExpiryDate = new Date();
      defaultExpiryDate.setFullYear(defaultExpiryDate.getFullYear() + 1); // 1 year from today
      
      const dataToValidate = {
        ...formData,
        expiresAt: formData.expiresAt ? new Date(formData.expiresAt) : defaultExpiryDate
      };

      // Validate form data
      const parsedCredentials = credentialSchema.safeParse(dataToValidate);
      if (!parsedCredentials.success) {
        // Handle validation errors with specific field messages
        const errors: Record<string, string> = {};
        parsedCredentials.error.issues.forEach((issue) => {
          const fieldName = issue.path[0] as string;
          errors[fieldName] = issue.message;
        });
        setFieldErrors(errors);
        // setError('Please fix the validation errors below');
        return;
      }

      console.log('Submitting form data:', formData);
      
      // Convert Date object to ISO string for API call
      const apiData = {
        ...parsedCredentials.data,
        expiresAt: parsedCredentials.data.expiresAt?.toISOString()
      };
      
      const response = await issueCredential(apiData);
      
      console.log('API Response:', response);
      if(!response.success){
        setError(response.message)
      }
      setResult(response);
      if(response.success && !response.isAlreadyExist){
        // Reset form on success
        setFormData({
          holderName: '',
          holderEmail: '',
          issuerName: '',
          credentialType: '',
          expiresAt: '',
        });
      }
    } catch (err: any) {
      console.log('Error issuing credential:', err);
      setError('Failed to issue credential. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-4xl bg-white rounded-lg shadow-md p-8">
        <div className='flex justify-between items-center mb-8'>
          <h2 className="text-3xl font-bold text-gray-900">Issue New Credential</h2>
          <div className="flex gap-3">
            <Link 
              href="/verify" 
              className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md font-medium transition-colors"
            >
              Verify Credential →
            </Link>
            <Link 
              href="/" 
              className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-md font-medium transition-colors"
            >
              Home Page →
            </Link>
          </div>
        </div>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="holderName" className="block text-sm font-medium text-gray-700 mb-2">
                Holder Name *
              </label>
              <input
                type="text"
                id="holderName"
                name="holderName"
                value={formData.holderName}
                onChange={handleInputChange}
                required
                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:border-transparent ${
                  fieldErrors.holderName 
                    ? 'border-red-300 focus:ring-red-500' 
                    : 'border-gray-300 focus:ring-blue-500'
                }`}
                placeholder="Enter holder's full name"
              />
              {fieldErrors.holderName && (
                <p className="mt-1 text-sm text-red-600">{fieldErrors.holderName}</p>
              )}
            </div>
            <div>
              <label htmlFor="holderEmail" className="block text-sm font-medium text-gray-700 mb-2">
                Holder Email *
              </label>
              <input
                type="email"
                id="holderEmail"
                name="holderEmail"
                value={formData.holderEmail}
                onChange={handleInputChange}
                required
                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:border-transparent ${
                  fieldErrors.holderEmail 
                    ? 'border-red-300 focus:ring-red-500' 
                    : 'border-gray-300 focus:ring-blue-500'
                }`}
                placeholder="Enter holder's email address"
              />
              {fieldErrors.holderEmail && (
                <p className="mt-1 text-sm text-red-600">{fieldErrors.holderEmail}</p>
              )}
            </div>
            <div>
              <label htmlFor="issuerName" className="block text-sm font-medium text-gray-700 mb-2">
                Issuer Name *
              </label>
              <input
                type="text"
                id="issuerName"
                name="issuerName"
                value={formData.issuerName}
                onChange={handleInputChange}
                required
                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:border-transparent ${
                  fieldErrors.issuerName 
                    ? 'border-red-300 focus:ring-red-500' 
                    : 'border-gray-300 focus:ring-blue-500'
                }`}
                placeholder="Enter issuer organization name"
              />
              {fieldErrors.issuerName && (
                <p className="mt-1 text-sm text-red-600">{fieldErrors.issuerName}</p>
              )}
            </div>
            <div>
              <label htmlFor="credentialType" className="block text-sm font-medium text-gray-700 mb-2">
                Credential Type *
              </label>
              <select
                id="credentialType"
                name="credentialType"
                value={formData.credentialType}
                onChange={handleInputChange}
                required
                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:border-transparent ${
                  fieldErrors.credentialType 
                    ? 'border-red-300 focus:ring-red-500' 
                    : 'border-gray-300 focus:ring-blue-500'
                }`}
              >
                <option value="">Select credential type</option>
                <option value="BachelorDegree">Bachelor Degree</option>
                <option value="MasterDegree">Master Degree</option>
                <option value="PhD">PhD</option>
                <option value="Diploma">Diploma</option>
                <option value="SecondaryDegree">Secondary Degree</option>
              </select>
              {fieldErrors.credentialType && (
                <p className="mt-1 text-sm text-red-600">{fieldErrors.credentialType}</p>
              )}
            </div>

            {/* Expiration Date */}
            <div>
              <label htmlFor="expiresAt" className="block text-sm font-medium text-gray-700 mb-2">
                Expiry Date (Optional)
              </label>
              <input
                type="date"
                id="expiresAt"
                name="expiresAt"
                value={formData.expiresAt}
                onChange={handleInputChange}
                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:border-transparent ${
                  fieldErrors.expiresAt 
                    ? 'border-red-300 focus:ring-red-500' 
                    : 'border-gray-300 focus:ring-blue-500'
                }`}
                placeholder="Leave empty for 1 year from today"
              />
              {fieldErrors.expiresAt && (
                <p className="mt-1 text-sm text-red-600">{fieldErrors.expiresAt}</p>
              )}
              <p className="mt-1 text-sm text-gray-500">If not specified, credential will expire 1 year from today</p>
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={loading}
              className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white px-8 py-3 rounded-lg font-medium transition-colors"
            >
              {loading ? 'Issuing...' : 'Issue Credential'}
            </button>
          </div>
        </form>

        {/* Error Display */}
        {error && (
          <div className="mt-6 bg-red-50 border border-red-200 rounded-md p-4">
            <div className="flex">
              <div className="ml-3">
                <h3 className="text-sm font-medium text-red-800">Error</h3>
                <div className="mt-2 text-sm text-red-700">
                  {error}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Success Display */}
        {result && result.success && (
          <div className="mt-6 bg-green-50 border border-green-200 rounded-md p-4">
            <div className="flex">
              <div className="ml-3">
                <h3 className="text-sm font-medium text-green-800">Success!</h3>
                <div className="mt-2 text-sm text-green-700">
                  <p>{`Credential issued successfully! ID: ${result.data?.holderEmail} and Credential Type: ${result.data?.credentialType}`}</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default IssuePage;