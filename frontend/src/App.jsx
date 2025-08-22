import React, { useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import CrawlerForm from './components/CrawlerForm';
import CommandForm from './components/CommandForm';
import CommandOutput from './components/CommandOutput';
import CrawlerHistory from './components/CrawlerHistory';
import './App.css';

const queryClient = new QueryClient();

function TabPanel({ children, value, index }) {
  return (
    <div hidden={value !== index} className="tab-panel">
      {value === index && children}
    </div>
  );
}

function App() {
  const [tabValue, setTabValue] = useState(0);
  const [commandHistory, setCommandHistory] = useState([]);
  const [crawlerRefresh, setCrawlerRefresh] = useState(0);

  const handleTabChange = (newValue) => {
    setTabValue(newValue);
  };

  const handleCommandExecuted = (command, output) => {
    setCommandHistory([...commandHistory, { command, output }]);
  };

  const handleCrawlSuccess = () => {
    setCrawlerRefresh(prev => prev + 1);
  };

  return (
    <QueryClientProvider client={queryClient}>
      <div className="container">
        <h1 className="title">S4E Project Dashboard</h1>
        
        <div className="tabs">
          <button 
            className={tabValue === 0 ? 'tab active' : 'tab'}
            onClick={() => handleTabChange(0)}
          >
            Crawler
          </button>
          <button 
            className={tabValue === 1 ? 'tab active' : 'tab'}
            onClick={() => handleTabChange(1)}
          >
            Command Execution
          </button>
          <button 
            className={tabValue === 2 ? 'tab active' : 'tab'}
            onClick={() => handleTabChange(2)}
          >
            History
          </button>
        </div>
        
        <TabPanel value={tabValue} index={0}>
          <CrawlerForm onCrawlSuccess={handleCrawlSuccess} />
          <CrawlerHistory refresh={crawlerRefresh} />
        </TabPanel>
        
        <TabPanel value={tabValue} index={1}>
          <CommandForm onCommandExecuted={handleCommandExecuted} />
          <CommandOutput commandHistory={commandHistory} />
        </TabPanel>
        
        <TabPanel value={tabValue} index={2}>
          <CrawlerHistory refresh={crawlerRefresh} />
        </TabPanel>
      </div>
    </QueryClientProvider>
  );
}

export default App;