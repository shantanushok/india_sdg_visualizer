import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { useParams, useNavigate } from 'react-router-dom';
import './TrendAnalysisPage.css';

function TrendAnalysisPage({ graphqlData }) {
  const { goal } = useParams();
  const navigate = useNavigate();
  const [indicators, setIndicators] = useState([]);
  const [selectedIndicator, setSelectedIndicator] = useState(null);
  const [selectedState, setSelectedState] = useState('All States');
  const [chartData, setChartData] = useState([]);
  const [availableStates, setAvailableStates] = useState([]);
  const [indicatorInfo, setIndicatorInfo] = useState(null);

  // Extract indicators that have data for multiple years (at least 2)
  useEffect(() => {
    if (graphqlData && graphqlData.length > 0) {
      const indicatorGroups = {};
      
      graphqlData.forEach(item => {
        if (!indicatorGroups[item.indicator_name]) {
          indicatorGroups[item.indicator_name] = new Set();
        }
        indicatorGroups[item.indicator_name].add(item.year);
      });
      
      // Filter indicators that have at least 2 years of data for trend analysis
      const validIndicators = Object.keys(indicatorGroups).filter(
        indicator => indicatorGroups[indicator].size >= 2
      );
      
      setIndicators(validIndicators);
      
      if (validIndicators.length > 0) {
        setSelectedIndicator(validIndicators[0]);
      }
    }
  }, [graphqlData]);

  // Extract available states for selected indicator
  useEffect(() => {
    if (selectedIndicator && graphqlData) {
      const states = [...new Set(
        graphqlData
          .filter(item => item.indicator_name === selectedIndicator)
          .map(item => item.state)
      )].sort();
      
      setAvailableStates(['All States', ...states]);
    }
  }, [selectedIndicator, graphqlData]);

  // Fetch indicator info from MongoDB
  useEffect(() => {
    if (selectedIndicator) {
      fetch(`http://localhost:5000/api/indicators/name/${encodeURIComponent(selectedIndicator)}`)
        .then(res => res.ok ? res.json() : null)
        .then(data => setIndicatorInfo(data))
        .catch(err => console.error("Error fetching indicator info:", err));
    }
  }, [selectedIndicator]);

  // Prepare chart data
  useEffect(() => {
    if (selectedIndicator && graphqlData) {
      let filteredData = graphqlData.filter(
        item => item.indicator_name === selectedIndicator
      );

      if (selectedState === 'All States') {
        const yearGroups = {};
        
        filteredData.forEach(item => {
          if (!yearGroups[item.year]) {
            yearGroups[item.year] = [];
          }
          yearGroups[item.year].push(item.indicator_value);
        });
        
        const averaged = Object.keys(yearGroups)
          .map(year => ({
            year: parseInt(year),
            value: parseFloat(
              (yearGroups[year].reduce((sum, val) => sum + val, 0) / yearGroups[year].length).toFixed(2)
            ),
            label: 'India Average'
          }))
          .sort((a, b) => a.year - b.year);
        
        setChartData(averaged);
      } else {
        const stateData = filteredData
          .filter(item => item.state === selectedState)
          .map(item => ({
            year: item.year,
            value: parseFloat(item.indicator_value.toFixed(2)),
            label: selectedState
          }))
          .sort((a, b) => a.year - b.year);
        
        setChartData(stateData);
      }
    }
  }, [selectedIndicator, selectedState, graphqlData]);

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="trend-custom-tooltip">
          <p className="trend-tooltip-year">Year: {payload[0].payload.year}</p>
          <p className="trend-tooltip-value">
            Value: <strong>{payload[0].value}</strong>
          </p>
          <p className="trend-tooltip-label">{payload[0].payload.label}</p>
        </div>
      );
    }
    return null;
  };

  const calculateTrend = () => {
    if (chartData.length < 2) return null;
    const firstValue = chartData[0].value;
    const lastValue = chartData[chartData.length - 1].value;
    const change = lastValue - firstValue;
    const percentChange = (change / firstValue * 100).toFixed(1);
    return { change, percentChange, isPositive: change > 0 };
  };

  const trend = calculateTrend();

  return (
    <div className="trend-page">
      {/* Header Section */}
      <div className="trend-page-header">
        <button className="back-button" onClick={() => navigate(`/sdg/${goal}`)}>
          ← Back to SDG {goal}
        </button>
        <div className="header-content">
          <h1>Trend Analysis</h1>
          <p>Track indicator progression across multiple years for SDG Goal {goal}</p>
        </div>
      </div>

      <div className="trend-container">
        {/* Sidebar with Indicators */}
        <aside className="trend-sidebar">
          <div className="sidebar-header">
            <h2>Select Indicator</h2>
            <span className="indicator-count">{indicators.length} Available</span>
          </div>
          
          {indicators.length === 0 ? (
            <div className="no-indicators">
              <span className="icon">📊</span>
              <p>No multi-year indicators available for this SDG goal.</p>
            </div>
          ) : (
            <div className="indicators-scroll">
              {indicators.map((name, index) => (
                <div
                  key={name}
                  className={`indicator-card ${name === selectedIndicator ? 'selected' : ''}`}
                  onClick={() => setSelectedIndicator(name)}
                >
                  <span className="indicator-number">{index + 1}</span>
                  <span className="indicator-name">{name}</span>
                </div>
              ))}
            </div>
          )}
        </aside>

        {/* Main Content Area */}
        <main className="trend-content">
          {!selectedIndicator ? (
            <div className="trend-placeholder">
              <div className="placeholder-icon">📈</div>
              <h3>Select an Indicator</h3>
              <p>Choose an indicator from the sidebar to visualize its trend over time.</p>
            </div>
          ) : (
            <>
              {/* State Selector Bar */}
              <div className="state-selector-bar">
                <label>View data for:</label>
                <select
                  value={selectedState}
                  onChange={(e) => setSelectedState(e.target.value)}
                  className="state-dropdown"
                >
                  {availableStates.map(state => (
                    <option key={state} value={state}>{state}</option>
                  ))}
                </select>
              </div>

              {chartData.length === 0 ? (
                <div className="trend-no-data">
                  <span className="icon">⚠️</span>
                  <h3>No Data Available</h3>
                  <p>No trend data found for "{selectedIndicator}" in {selectedState}.</p>
                </div>
              ) : (
                <>
                  {/* Chart Section */}
                  <div className="chart-section">
                    <div className="chart-title-bar">
                      <div>
                        <h2>{selectedIndicator}</h2>
                        <p className="chart-meta">{selectedState} • {chartData.length} data points</p>
                      </div>
                      {trend && (
                        <div className={`trend-badge ${trend.isPositive ? 'positive' : 'negative'}`}>
                          <span className="trend-arrow">{trend.isPositive ? '↑' : '↓'}</span>
                          <span className="trend-percent">{Math.abs(trend.percentChange)}%</span>
                        </div>
                      )}
                    </div>

                    <div className="chart-wrapper">
                      <ResponsiveContainer width="100%" height={450}>
                        <LineChart
                          data={chartData}
                          margin={{ top: 10, right: 30, left: 10, bottom: 10 }}
                        >
                          <defs>
                            <linearGradient id="lineGradient" x1="0" y1="0" x2="1" y2="0">
                              <stop offset="0%" stopColor="#34d399" />
                              <stop offset="100%" stopColor="#10b981" />
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                          <XAxis 
                            dataKey="year" 
                            tick={{ fill: '#6b7280', fontSize: 14 }}
                            tickLine={{ stroke: '#d1d5db' }}
                          />
                          <YAxis 
                            tick={{ fill: '#6b7280', fontSize: 14 }}
                            tickLine={{ stroke: '#d1d5db' }}
                          />
                          <Tooltip content={<CustomTooltip />} />
                          <Legend 
                            wrapperStyle={{ paddingTop: '20px' }}
                            iconType="line"
                          />
                          <Line
                            type="monotone"
                            dataKey="value"
                            stroke="url(#lineGradient)"
                            strokeWidth={3}
                            dot={{ fill: '#10b981', r: 5, strokeWidth: 2, stroke: '#fff' }}
                            activeDot={{ r: 7, strokeWidth: 2 }}
                            name={selectedIndicator}
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Insights Cards */}
                  <div className="insights-section">
                    <h3>Key Insights</h3>
                    <div className="insights-cards">
                      <div className="insight-box">
                        <div className="insight-icon">📅</div>
                        <div className="insight-content">
                          <span className="insight-label">First Year</span>
                          <span className="insight-value">{chartData[0].year}</span>
                          <span className="insight-detail">{chartData[0].value}</span>
                        </div>
                      </div>

                      <div className="insight-box">
                        <div className="insight-icon">📊</div>
                        <div className="insight-content">
                          <span className="insight-label">Latest Year</span>
                          <span className="insight-value">{chartData[chartData.length - 1].year}</span>
                          <span className="insight-detail">{chartData[chartData.length - 1].value}</span>
                        </div>
                      </div>

                      <div className="insight-box">
                        <div className={`insight-icon ${trend?.isPositive ? 'positive' : 'negative'}`}>
                          {trend?.isPositive ? '📈' : '📉'}
                        </div>
                        <div className="insight-content">
                          <span className="insight-label">Overall Change</span>
                          <span className={`insight-value ${trend?.isPositive ? 'positive' : 'negative'}`}>
                            {trend?.isPositive ? '+' : ''}{trend?.change.toFixed(2)}
                          </span>
                          <span className="insight-detail">{trend?.percentChange}% change</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Indicator Information */}
                  {indicatorInfo && (
                    <div className="info-section">
                      <h3>About This Indicator</h3>
                      <div className="info-grid">
                        <div className="info-block">
                          <h4>Description</h4>
                          <p>{indicatorInfo.description || "No description available."}</p>
                        </div>
                        <div className="info-block">
                          <h4>Significance</h4>
                          <p>{indicatorInfo.significance || "No significance information available."}</p>
                        </div>
                      </div>
                      {indicatorInfo.inverse_scale && (
                        <div className="info-note">
                          <span className="note-icon">ℹ️</span>
                          <span>Lower values indicate better performance for this indicator</span>
                        </div>
                      )}
                    </div>
                  )}
                </>
              )}
            </>
          )}
        </main>
      </div>
    </div>
  );
}

export default TrendAnalysisPage;