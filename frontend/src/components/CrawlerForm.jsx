import React, { useState } from 'react';
import { useApi } from '../hooks/useApi';

const CrawlerForm = ({ onCrawlSuccess }) => {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const { addWebPage } = useApi();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const result = await addWebPage(url);
      setSuccess(`URL added successfully. Found ${result['URLS found']} URLs.`);
      setUrl('');
      if (onCrawlSuccess) onCrawlSuccess();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h2>Web Crawler</h2>
      {error && <div className="error">{error}</div>}
      {success && <div className="success">{success}</div>}
      
      <form onSubmit={handleSubmit} className="form">
        <input
          type="url"
          placeholder="https://example.com"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          required
          disabled={loading}
          className="input"
        />
        <button type="submit" disabled={loading} className="btn btn-primary">
          {loading ? 'Crawling...' : 'Start Crawling'}
        </button>
      </form>
    </div>
  );
};

export default CrawlerForm;