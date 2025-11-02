import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, useParams } from 'react-router-dom';
import { gql } from '@apollo/client/core';
import { ApolloProvider } from '@apollo/client/react';
import { useQuery } from '@apollo/client/react';
import client from './apolloClient';
import SDGSelectionPage from './components/SDGSelectionPage';
import SDGDetailPage from './components/SDGDetailPage';
import TrendAnalysisPage from './components/TrendAnalysisPage';
import ErrorBoundary from './components/ErrorBoundary';
import Navbar from './components/Navbar';
import './App.css';

// Lazy load components for better performance
const LandingPage = lazy(() => import('./components/LandingPage'));

// Loading component
const LoadingSpinner = () => (
  <div style={{
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '80vh',
    background: 'linear-gradient(135deg, #f8fffe 0%, #e8f5f0 50%, #f0f9f5 100%)'
  }}>
    <div style={{ textAlign: 'center', color: '#2c5530' }}>
      <div style={{
        width: '50px',
        height: '50px',
        border: '4px solid #e8f5f0',
        borderTop: '4px solid #2c5530',
        borderRadius: '50%',
        animation: 'spin 1s linear infinite',
        margin: '0 auto 20px'
      }}></div>
      <h3 style={{ margin: '0', fontSize: '1.2rem', fontWeight: '600' }}>
        Loading India SDG Visualizer...
      </h3>
      <p style={{ margin: '10px 0 0', fontSize: '1rem', opacity: '0.8' }}>
        Preparing sustainable development data
      </p>
      <style>
        {`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}
      </style>
    </div>
  </div>
);

// GraphQL query for SDG detail
const INDICATORS_QUERY = gql`
  query GetIndicators($sdg_goal: Int) {
    indicatorValues(sdg_goal: $sdg_goal) {
      indicator_name
      state
      indicator_value
      year
    }
  }
`;

// Wrapper for SDGDetailPage to extract :goal param and fetch GraphQL data
function SDGDetailPageWrapper() {
  const { goal } = useParams();
  const { loading, error, data } = useQuery(INDICATORS_QUERY, {
    variables: { sdg_goal: Number(goal) },
  });

  if (loading) return <LoadingSpinner />;
  if (error) return <div>Error loading data</div>;

  return <SDGDetailPage sdgGoal={Number(goal)} graphqlData={data.indicatorValues} />;
}

// Wrapper for TrendAnalysisPage
function TrendAnalysisPageWrapper() {
  const { goal } = useParams();
  const { loading, error, data } = useQuery(INDICATORS_QUERY, {
    variables: { sdg_goal: Number(goal) },
  });

  if (loading) return <LoadingSpinner />;
  if (error) return <div>Error loading data</div>;

  return <TrendAnalysisPage graphqlData={data.indicatorValues} />;
}

function App() {
  // Remove loading screen on app mount
  React.useEffect(() => {
    const loadingScreen = document.getElementById('loading-screen');
    if (loadingScreen) {
      setTimeout(() => {
        loadingScreen.style.opacity = '0';
        loadingScreen.style.transition = 'opacity 0.5s ease-out';
        setTimeout(() => {
          loadingScreen.remove();
        }, 500);
      }, 1000);
    }
  }, []);

  return (
    <ApolloProvider client={client}>
      <ErrorBoundary>
        <Router>
          <div className="App">
            <Navbar />
            <Suspense fallback={<LoadingSpinner />}>
              <Routes>
                <Route path="/" element={<LandingPage />} />
                <Route path="/sdg-selection" element={<SDGSelectionPage />} />
                <Route path="/sdg/:goal" element={<SDGDetailPageWrapper />} />
                <Route path="/sdg/:goal/trends" element={<TrendAnalysisPageWrapper />} />
              </Routes>
            </Suspense>
          </div>
        </Router>
      </ErrorBoundary>
    </ApolloProvider>
  );
}

export default App;
