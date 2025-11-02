import React, { useState, useEffect } from 'react';
import DynamicMap from './DynamicMap';
import './SDGDetailPage.css';

function SDGDetailPage({ sdgGoal, graphqlData }) {
  console.log("SDGDetailPage props:", { sdgGoal, graphqlData });
  
  const [indicators, setIndicators] = useState([]);
  const [selectedIndicator, setSelectedIndicator] = useState(null);
  const [indicatorInfo, setIndicatorInfo] = useState(null);
  const [heatmapData, setHeatmapData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [availableYears, setAvailableYears] = useState([]);
  const [selectedYear, setSelectedYear] = useState(2023);

  // Extract available years from graphqlData
  useEffect(() => {
    if (graphqlData && graphqlData.length > 0) {
      const years = [...new Set(graphqlData.map(item => item.year))].sort((a, b) => b - a);
      setAvailableYears(years);
      
      // Set the most recent year as default if available
      if (years.length > 0 && !years.includes(selectedYear)) {
        setSelectedYear(years[0]);
      }
    }
  }, [graphqlData, selectedYear]);

  // Fetch indicator list from MongoDB
  useEffect(() => {
    console.log("Fetching indicators for goal:", sdgGoal);
    if (sdgGoal) {
      setLoading(true);
      setError(null);
      
      fetch(`http://localhost:5000/api/indicators/goal/${sdgGoal}`)
        .then(res => {
          if (!res.ok) {
            throw new Error(`HTTP error! status: ${res.status}`);
          }
          return res.json();
        })
        .then(data => {
          console.log("MongoDB indicators:", data);
          
          // Check if data is an array
          if (Array.isArray(data) && data.length > 0) {
            const indicatorNames = data.map(i => i.indicator_name);
            setIndicators(indicatorNames);
            
            // Automatically select the first indicator
            if (indicatorNames.length > 0) {
              setSelectedIndicator(indicatorNames[0]);
            }
          } else {
            setIndicators([]);
            setError("No indicators found for this SDG goal");
          }
          setLoading(false);
        })
        .catch(err => {
          console.error("Error fetching indicators:", err);
          setError(`Failed to load indicators: ${err.message}`);
          setLoading(false);
        });
    }
  }, [sdgGoal]);

  // Fetch meaning/significance from MongoDB
  useEffect(() => {
    console.log("Selected indicator:", selectedIndicator);
    if (selectedIndicator) {
      fetch(`http://localhost:5000/api/indicators/name/${encodeURIComponent(selectedIndicator)}`)
        .then(res => {
          if (!res.ok) {
            throw new Error(`HTTP error! status: ${res.status}`);
          }
          return res.json();
        })
        .then(data => {
          console.log("Indicator info:", data);
          setIndicatorInfo(data);
        })
        .catch(err => {
          console.error("Error fetching indicator info:", err);
          setIndicatorInfo(null);
        });
    }
  }, [selectedIndicator]);

  // Prepare heatmap data from GraphQL - filter by selected year
  useEffect(() => {
    console.log("Preparing heatmap data for:", selectedIndicator, "Year:", selectedYear);
    if (selectedIndicator && graphqlData) {
      const filtered = graphqlData.filter(
        i => i.indicator_name === selectedIndicator && i.year === selectedYear
      );
      console.log(`Filtered heatmap data (year ${selectedYear}):`, filtered);
      setHeatmapData(filtered);
    } else {
      setHeatmapData([]);
    }
  }, [selectedIndicator, selectedYear, graphqlData]);

  return (
    <div className="sdg-detail-page">
      <div className="sdg-detail-layout">
        <aside className="indicator-list">
          <h3>Indicators</h3>
          {loading ? (
            <div className="loading-message">Loading indicators...</div>
          ) : error ? (
            <div className="error-message">{error}</div>
          ) : indicators.length === 0 ? (
            <div className="empty-message">No indicators available</div>
          ) : (
            <ul>
              {indicators.map(name => (
                <li
                  key={name}
                  className={name === selectedIndicator ? 'active' : ''}
                  onClick={() => setSelectedIndicator(name)}
                  title={name}
                >
                  {name}
                </li>
              ))}
            </ul>
          )}
        </aside>
        <main className="heatmap-section">
          {/* Year Dropdown */}
          {selectedIndicator && availableYears.length > 0 && (
            <div className="year-selector">
              <label htmlFor="year-dropdown">Select Year:</label>
              <select
                id="year-dropdown"
                value={selectedYear}
                onChange={(e) => setSelectedYear(Number(e.target.value))}
                className="year-dropdown"
              >
                {availableYears.map(year => (
                  <option key={year} value={year}>
                    {year}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Trend Analysis Navigation Button */}
          {selectedIndicator && (
            <div className="navigation-actions">
              <button 
                className="trend-analysis-button"
                onClick={() => window.location.href = `/sdg/${sdgGoal}/trends`}
              >
                📈 View Trend Analysis
              </button>
            </div>
          )}

          {!selectedIndicator ? (
            <div className="placeholder-message">
              <h3>Select an indicator to view the heatmap</h3>
              <p>Choose an indicator from the list on the left to visualize data across Indian states.</p>
            </div>
          ) : heatmapData.length > 0 ? (
            <DynamicMap
              data={heatmapData}
              valueKey="indicator_value"
              stateKey="state"
              indicatorKey="indicator_name"
              inverseScale={indicatorInfo?.inverse_scale || false}
              title={`${selectedIndicator} (${selectedYear})`}
              width={1200}
              height={800}
              showLegend
              showTooltip
              tooltipId={`heatmap-${selectedIndicator}`}
            />
          ) : (
            <div className="no-data-message">
              <h3>No Data Available</h3>
              <p>No data available for "{selectedIndicator}" in {selectedYear}</p>
            </div>
          )}
          
          {selectedIndicator && indicatorInfo && (
            <div className="indicator-info">
              <h4>About This Indicator</h4>
              <div className="info-item">
                <strong>Description:</strong>
                <p>{indicatorInfo.description || "No description available."}</p>
              </div>
              <div className="info-item">
                <strong>Significance:</strong>
                <p>{indicatorInfo.significance || "No significance information available."}</p>
              </div>
              {indicatorInfo.inverse_scale && (
                <div className="info-badge">
                  <span className="badge inverse-scale-badge">📊 Lower values indicate better performance</span>
                </div>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default SDGDetailPage;