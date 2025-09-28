import { useState } from 'react';
import NonVirtualizedPage from './pages/non_virtualized_page';
import ReactWindowPage from './pages/react_window_page';
import CssContentVisibilityPage from './pages/css_content_visibility_page';
import TanstackVirtualPage from './pages/tanstack_virtual_page';
import ReactVirtualizedPage from './pages/react_virtualized_page';
import './App.css';

type Page = 'home' | 'non-virtualized' | 'react-window' | 'css-content-visibility' | 'tanstack-virtual' | 'react-virtualized';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'non-virtualized':
        return <NonVirtualizedPage />;
      case 'react-window':
        return <ReactWindowPage />;
      case 'css-content-visibility':
        return <CssContentVisibilityPage />;
      case 'tanstack-virtual':
        return <TanstackVirtualPage />;
      case 'react-virtualized':
        return <ReactVirtualizedPage />;
      default:
        return (
          <div className="page-selector">
            <h1>Virtual Scroll Implementations</h1>
            <button onClick={() => setCurrentPage('non-virtualized')}>
              1. Non-Virtualized Page
            </button>
            <button onClick={() => setCurrentPage('react-window')}>
              2. React-Window Page
            </button>
            <button onClick={() => setCurrentPage('css-content-visibility')}>
              3. CSS Content-Visibility Page
            </button>
            <button onClick={() => setCurrentPage('tanstack-virtual')}>
              4. @tanstack/react-virtual Page
            </button>
            <button onClick={() => setCurrentPage('react-virtualized')}>
              5. React-Virtualized Page
            </button>
          </div>
        );
    }
  };

  return (
    <div className="App">
      {currentPage !== 'home' && (
        <button className="back-button" onClick={() => setCurrentPage('home')}>
          &larr; Back to Home
        </button>
      )}
      {renderPage()}
    </div>
  );
}

export default App;

