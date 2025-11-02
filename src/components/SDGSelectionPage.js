import React, { useEffect, useState } from 'react';
import { gql } from '@apollo/client/core';
import { ApolloProvider } from '@apollo/client/react';
import { useQuery } from '@apollo/client/react';
import client from '../apolloClient';
import './SDGSelectionPage.css';

const SDG_GOALS_QUERY = gql`
  query GetSDGGoals {
    indicatorValues {
      sdg_goal
      sdg_name
    }
  }
`;

// SDG icons mapping (you can customize these)
const SDG_ICONS = {
  1: '🎯',
  2: '🌾',
  3: '💚',
  4: '📚',
  5: '⚖️',
  6: '💧',
  7: '⚡',
  8: '📈',
  9: '🏗️',
  10: '🤝',
  11: '🏙️',
  12: '♻️',
  13: '🌍',
  14: '🌊',
  15: '🌳',
  16: '⚖️',
  17: '🤝'
};

function SDGSelection() {
  const { loading, error, data } = useQuery(SDG_GOALS_QUERY);
  const [sdgs, setSdgs] = useState([]);

  useEffect(() => {
    if (data && data.indicatorValues) {
      // Get unique SDG goals
      const uniqueSdgs = [];
      const seen = new Set();
      data.indicatorValues.forEach(item => {
        if (!seen.has(item.sdg_goal)) {
          seen.add(item.sdg_goal);
          uniqueSdgs.push({ sdg_goal: item.sdg_goal, sdg_name: item.sdg_name });
        }
      });
      setSdgs(uniqueSdgs.sort((a, b) => a.sdg_goal - b.sdg_goal));
    }
  }, [data]);

  if (loading) {
    return (
      <div className="sdg-selection-container">
        <div className="sdg-loading">
          <div className="sdg-loading-spinner"></div>
          <p className="sdg-loading-text">Loading SDG Goals...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="sdg-selection-container">
        <div className="sdg-error">
          <div className="sdg-error-icon">⚠️</div>
          <p className="sdg-error-text">Error loading SDG Goals. Please try again later.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="sdg-selection-container">
      <div className="sdg-selection-wrapper">
        <div className="sdg-selection-header">
          <h1>Explore Sustainable Development Goals</h1>
          <p>
            Select any SDG goal below to visualize India's progress through interactive 
            heatmaps and comprehensive indicator analysis
          </p>
        </div>

        <div className="sdg-buttons">
          {sdgs.map(sdg => (
            <button
              key={sdg.sdg_goal}
              className="sdg-button"
              onClick={() => window.open(`/sdg/${sdg.sdg_goal}`, '_blank')}
              aria-label={`View ${sdg.sdg_name || `SDG ${sdg.sdg_goal}`}`}
            >
              <div className="sdg-button-content">
                <div className="sdg-icon">
                  {SDG_ICONS[sdg.sdg_goal] || '🎯'}
                </div>
                <div className="sdg-number">SDG {sdg.sdg_goal}</div>
                <div className="sdg-name">
                  {sdg.sdg_name || `Goal ${sdg.sdg_goal}`}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// Wrap with ApolloProvider
export default function SDGSelectionPage() {
  return (
    <ApolloProvider client={client}>
      <SDGSelection />
    </ApolloProvider>
  );
}