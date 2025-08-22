import React, { useState } from 'react';
import { useApi } from '../hooks/useApi';

const CommandForm = ({ onCommandExecuted }) => {
  const [command, setCommand] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { getCommandOutput } = useApi();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const result = await getCommandOutput(command);
      if (onCommandExecuted) onCommandExecuted(command, result['CLI Output:']);
      setCommand('');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h2>Execute Command</h2>
      {error && <div className="error">{error}</div>}
      
      <form onSubmit={handleSubmit} className="form">
        <input
          type="text"
          placeholder="Enter command here"
          value={command}
          onChange={(e) => setCommand(e.target.value)}
          required
          disabled={loading}
          className="input"
        />
        <button type="submit" disabled={loading} className="btn btn-secondary">
          {loading ? 'Executing...' : 'Execute'}
        </button>
      </form>
    </div>
  );
};

export default CommandForm;