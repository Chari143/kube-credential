'use client'
import { useState } from 'react';
import { verifyCredential } from '@/services/api';
import type { VerificationRequest, VerificationResponse } from '@/types/credential';
import Link from 'next/link';

const VerifyPage = () => {
  const [formData, setFormData] = useState<VerificationRequest>({
    holderEmail: '',
    credentialType: '',
  });

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<VerificationResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await verifyCredential(formData);
      setResult(response);
    } catch (err: any) {
      setError(err.message || 'Failed to verify credential');
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      holderEmail: '',
      credentialType: '',
    });
    setResult(null);
    setError(null);
  };

  return (
    <div className="mx-auto min-h-screen flex justify-center items-center">
      <div className="w-full max-w-4xl bg-white rounded-lg shadow-md p-8">
        <div className='flex justify-between items-center mb-8'>
          <h2 className="text-3xl font-bold text-gray-900">Verify Credential</h2>
          <div className="flex gap-3">
            <Link 
              href="/issue" 
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md font-medium transition-colors"
            >
              Issue Credential →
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
          <div className="max-w-4xl grid grid-cols-2 gap-4">
            <div className='col-span-1'>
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
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                placeholder="Enter holder's email address to verify credential"
              />
            </div>
            <div className='col-span-1'>
              <label htmlFor="credentialType" className="block text-sm font-medium text-gray-700 mb-2">
                Credential Type *
              </label>
              <select
                id="credentialType"
                name="credentialType"
                value={formData.credentialType}
                onChange={handleInputChange}
                required
                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:border-transparent border-gray-300 focus:ring-blue-500`}
              >
                <option value="">Select credential type</option>
                <option value="BachelorDegree">Bachelor Degree</option>
                <option value="MasterDegree">Master Degree</option>
                <option value="PhD">PhD</option>
                <option value="Diploma">Diploma</option>
                <option value="SecondaryDegree">Secondary Degree</option>
              </select>
            </div>
          </div>

          <div className="flex justify-center gap-4">
            <button
              type="submit"
              disabled={loading}
              className="bg-green-600 hover:bg-green-700 disabled:bg-green-400 text-white px-8 py-3 rounded-lg font-medium transition-colors"
            >
              {loading ? 'Verifying...' : 'Verify Credential'}
            </button>
          </div>
        </form>

        {/* Error Display */}
        {error && (
          <div className="mt-6 bg-red-50 border border-red-200 rounded-md p-4">
            <div className="flex">
              <div className="ml-3">
                <h3 className="text-sm font-medium text-red-800">Verification Failed</h3>
                <div className="mt-2 text-sm text-red-700">
                  {error}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Verification Result */}
        {result && (
          <div className={`mt-6 border rounded-md p-4 ${
            result.success 
              ? 'bg-green-50 border-green-200' 
              : 'bg-red-50 border-red-200'
          }`}>
            <div className="flex">
              <div className="ml-3">
                <h3 className={`text-sm font-medium ${
                  result.success ? 'text-green-800' : 'text-red-800'
                }`}>
                  {result.success ? '✓ Credential Valid' : '✗ Credential Invalid'}
                </h3>
                
                {result.success && result.data && (
                  <div className="mt-4 bg-white p-4 rounded border">
                    <h4 className="font-medium text-gray-900 mb-3">Credential Information:</h4>
                    <div className="grid md:grid-cols-2 gap-4 text-sm">
                      <div>
                        <p><strong>Credential ID:</strong> {result.data.credentialId}</p>
                        <p><strong>Holder Email:</strong> {result.data.holderEmail}</p>
                        <p><strong>Credential Type:</strong> {result.data.credentialType}</p>
                        <p><strong>Issued At:</strong> {new Date(result.data.issuedAt).toLocaleDateString()}</p>
                        {result.data.expiresAt && (
                          <p><strong>Expires At:</strong> {new Date(result.data.expiresAt).toLocaleDateString()}</p>
                        )}
                      </div>
                      <div>
                        <p><strong>Issued By Worker:</strong> {result.data.workerId}</p>
                        <p><strong>Verified At:</strong> {new Date(result.data.verifiedAt).toLocaleString()}</p>
                      </div>
                    </div>
                  </div>
                )}
                
                {result.success && !result.data && (
                  <div className="mt-4 bg-white p-4 rounded border">
                    <p>{result.message}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default VerifyPage;