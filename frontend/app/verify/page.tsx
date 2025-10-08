'use client'
import { useState } from 'react';
import { verificationApi } from '@/services/api';
import type { VerificationRequest, VerificationResponse } from '@/types/credential';
import Link from 'next/link';

const VerifyPage = () => {
  const [formData, setFormData] = useState<VerificationRequest>({
    credentialId: '',
    holderName: '',
    holderEmail: '',
    issuerName: '',
    credentialType: '',
    expiresAt: undefined,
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
      const response = await verificationApi.verifyCredential(formData);
      setResult(response);
    } catch (err: any) {
      setError(err.message || 'Failed to verify credential');
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      credentialId: '',
      holderName: '',
      holderEmail: '',
      issuerName: '',
      credentialType: '',
      expiresAt: undefined,
    });
    setResult(null);
    setError(null);
  };

  return (
    <div className="mx-auto min-h-screen flex justify-center items-center">
      <div className="w-full max-w-4xl bg-white rounded-lg shadow-md p-8">
        <div className='flex justify-between items-center'>
        <h2 className="text-3xl font-bold text-gray-900 mb-8">Verify Credential</h2>
        <Link href="/" className='text-blue-500 hover:text-blue-700'>Go to Home Page-&gt;</Link>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
          <div>
              <label htmlFor="credentialId" className="block text-sm font-medium text-gray-700 mb-2">
                Credential ID *
              </label>
              <input
                type="text"
                id="credentialId"
                name="credentialId"
                value={formData.credentialId}
                onChange={handleInputChange}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                placeholder="Enter the credential ID to verify"
              />
            </div>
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
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter holder's full name"
              />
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
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter holder's email address"
              />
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
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter issuer organization name"
              />
            </div>
            <div>
              <label htmlFor="credentialType" className="block text-sm font-medium text-gray-700 mb-2">
                Credential Type *
              </label>
              <input
                type="text"
                id="credentialType"
                name="credentialType"
                value={formData.credentialType}
                onChange={handleInputChange}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter credential type"
              />
            </div>

            {/* Expiration Date */}
            <div>
              <label htmlFor="expiresAt" className="block text-sm font-medium text-gray-700 mb-2">
                Expiration Date (Optional)
              </label>
              <input
                type="date"
                id="expiresAt"
                name="expiresAt"
                value={formData.expiresAt ? new Date(formData.expiresAt).toISOString().split('T')[0] : ''}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

          </div>

          {/* Action Buttons */}
          <div className="flex justify-between">
            <button
              type="button"
              onClick={resetForm}
              className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-3 rounded-lg font-medium transition-colors"
            >
              Reset
            </button>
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
            result.data?.isValid 
              ? 'bg-green-50 border-green-200' 
              : 'bg-red-50 border-red-200'
          }`}>
            <div className="flex">
              <div className="ml-3">
                <h3 className={`text-sm font-medium ${
                  result.data?.isValid ? 'text-green-800' : 'text-red-800'
                }`}>
                  {result.data?.isValid ? '✓ Credential Valid' : '✗ Credential Invalid'}
                </h3>
                
                {result.data?.credential && (
                  <div className="mt-4 bg-white p-4 rounded border">
                    <h4 className="font-medium text-gray-900 mb-3">Credential Information:</h4>
                    <div className="grid md:grid-cols-2 gap-4 text-sm">
                      <div>
                        <p><strong>ID:</strong> {result.data.credential.credentialId}</p>
                        <p><strong>Holder:</strong> {result.data.credential.holderName}</p>
                        <p><strong>Email:</strong> {result.data.credential.holderEmail}</p>
                        <p><strong>Type:</strong> {result.data.credential.credentialType}</p>
                      </div>
                      <div>
                        <p><strong>Issuer:</strong> {result.data.credential.issuerName}</p>
                        <p><strong>Issued:</strong> {new Date(result.data.credential.issuedAt).toLocaleString()}</p>
                        <p><strong>Status:</strong> 
                          <span className={`ml-1 px-2 py-1 rounded text-xs ${
                            result.data.credential.status === 'active' 
                              ? 'bg-green-100 text-green-800' 
                              : 'bg-red-100 text-red-800'
                          }`}>
                            {result.data.credential.status}
                          </span>
                        </p>
                        {result.data.credential.expiresAt && (
                          <p><strong>Expires:</strong> {new Date(result.data.credential.expiresAt).toLocaleString()}</p>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {result.data?.verificationLog && (
                  <div className="mt-4 bg-gray-50 p-4 rounded border">
                    <h4 className="font-medium text-gray-900 mb-2">Verification Log:</h4>
                    <div className="text-sm text-gray-700">
                      <p><strong>Verified At:</strong> {new Date(result.data.verificationLog.verifiedAt).toLocaleString()}</p>
                      <p><strong>Verified By:</strong> {result.data.verificationLog.verifiedBy}</p>
                      {result.data.verificationLog.reason && (
                        <p><strong>Reason:</strong> {result.data.verificationLog.reason}</p>
                      )}
                    </div>
                  </div>
                )}

                {!result.data?.isValid && result.data?.verificationLog?.reason && (
                  <div className="mt-4 text-sm text-red-700">
                    <p><strong>Reason for invalidity:</strong> {result.data.verificationLog.reason}</p>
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