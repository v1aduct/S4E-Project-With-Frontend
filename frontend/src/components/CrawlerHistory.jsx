import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import api from '../hooks/useApi';

const CrawlerHistory = ({ refresh }) => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [searchTerm, setSearchTerm] = useState('');

  const { data, isLoading, error } = useQuery({
    queryKey: ['webpages', refresh],
    queryFn: () => api.get('/GetWebpages').then(res => res.data),
    placeholderData: { webpages: [], total: 0, pages: 0, current_page: 0 },
  });

  const handleChangePage = (newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const filteredWebpages = data?.webpages?.filter((webpage) =>
    webpage.url.toLowerCase().includes(searchTerm.toLowerCase())
  ) || [];

  if (isLoading) {
    return (
      <div className="card">
        <h2>Crawler History</h2>
        <div className="loading">Loading...</div>
      </div>
    );
  }

  return (
    <div className="card">
      <h2>Crawler History</h2>
      
      {error && <div className="error">Failed to fetch webpages history</div>}
      
      <input
        type="text"
        placeholder="Search URLs..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="input"
      />
      
      <div className="table-container">
        <table className="table">
          <thead>
            <tr>
              <th>URL</th>
              <th>Sub URLs Count</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {filteredWebpages.length === 0 ? (
              <tr>
                <td colSpan={3} className="no-data">
                  No crawl history found
                </td>
              </tr>
            ) : (
              filteredWebpages
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map((webpage) => (
                  <tr key={webpage.id}>
                    <td style={{ color: '#333' }}>{webpage.url}</td>
                    <td className="count-cell">
                      <span className="chip">{webpage.subURLCount}</span>
                    </td>
                    <td style={{ color: '#333' }}>
                      {new Date(webpage.created_at).toLocaleString()}
                    </td>
                  </tr>
                ))
            )}
          </tbody>
        </table>
      </div>
      
      {filteredWebpages.length > 0 && (
        <div className="pagination">
          <span>Rows per page: </span>
          <select 
            value={rowsPerPage} 
            onChange={handleChangeRowsPerPage}
            style={{ color: '#333' }}
          >
            <option value={5}>5</option>
            <option value={10}>10</option>
            <option value={25}>25</option>
          </select>
          
          <span style={{ color: '#333' }}>
            {page * rowsPerPage + 1}-{Math.min((page + 1) * rowsPerPage, filteredWebpages.length)} of {filteredWebpages.length}
          </span>
          
          <button 
            onClick={() => handleChangePage(page - 1)} 
            disabled={page === 0}
            className="btn btn-small"
          >
            Previous
          </button>
          <button 
            onClick={() => handleChangePage(page + 1)} 
            disabled={(page + 1) * rowsPerPage >= filteredWebpages.length}
            className="btn btn-small"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default CrawlerHistory;