

import { useState } from 'react';
import { credentialApi } from '../services/api';
import type { CredentialRequest, CredentialResponse } from '../types/credential';
import { Link } from 'react-router-dom';

const IssuePage = () => {
  const [formData, setFormData] = useState<CredentialRequest>({
    holderName: '',
    holderEmail: '',
    issuerName: '',
    credentialType: '',
    expiresAt: undefined,
    metadata: {}
  });

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<CredentialResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleMetadataChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    try {
      const metadata = e.target.value ? JSON.parse(e.target.value) : {};
      setFormData(prev => ({
        ...prev,
        metadata
      }));
    } catch (err) {
      // Invalid JSON, keep the previous metadata
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await credentialApi.issueCredential({
        ...formData,
        expiresAt: formData.expiresAt ? new Date(formData.expiresAt) : undefined
      });
      setResult(response);
      
      // Reset form on success
      setFormData({
        holderName: '',
        holderEmail: '',
        issuerName: '',
        credentialType: '',
        expiresAt: undefined,
        metadata: {}
      });
    } catch (err: any) {
      setError(err.message || 'Failed to issue credential');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-md p-8">
        <div className='flex justify-between items-center'>

        <h2 className="text-3xl font-bold text-gray-900 mb-8">Issue New Credential</h2>
        <Link to="/" className='text-blue-500 hover:text-blue-700'>Go to Home Page-&gt;</Link>
        </div>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            {/* Holder Name */}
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

            {/* Holder Email */}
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

            {/* Issuer Name */}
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

            {/* Expiration Date */}
            <div className="md:col-span-2">
              <label htmlFor="expiresAt" className="block text-sm font-medium text-gray-700 mb-2">
                Expiration Date (Optional)
              </label>
              <input
                type="datetime-local"
                id="expiresAt"
                name="expiresAt"
                value={formData.expiresAt ? new Date(formData.expiresAt).toISOString().slice(0, 16) : ''}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Submit Button */}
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
                  <p>Credential issued successfully!</p>
                  {result.data && (
                    <div className="mt-4 bg-white p-4 rounded border">
                      <h4 className="font-medium text-gray-900 mb-2">Credential Details:</h4>
                      <div className="space-y-1 text-sm">
                        <p><strong>ID:</strong> {result.data.credentialId}</p>
                        <p><strong>Holder:</strong> {result.data.holderName}</p>
                        <p><strong>Type:</strong> {result.data.credentialType}</p>
                        <p><strong>Issued:</strong> {new Date(result.data.issuedAt).toLocaleString()}</p>
                        <p><strong>Status:</strong> {result.data.status}</p>
                        {result.data.expiresAt && (
                          <p><strong>Expires:</strong> {new Date(result.data.expiresAt).toLocaleString()}</p>
                        )}
                      </div>
                    </div>
                  )}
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