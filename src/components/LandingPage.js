import IndiaHeatmap from './IndiaHeatmap';
import './LandingPage.css';
import React from 'react';
import { useNavigate } from 'react-router-dom';

const LandingPage = () => {
   const navigate = useNavigate();
  return (
    <div className="landing-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-container">
          <div className="hero-content">
            <div className="hero-text">
              <h1 className="hero-title">
                India SDG Visualizer 
              </h1>
              <p className="hero-subtitle">
                Explore different sustainable development goals and respective indicators . 
                Track progress towards Sustainable Development Goals with interactive heatmaps, 
                and find out meaning behind the different indicators used to track development .
              </p>
              <div className="hero-features">
                <div className="hero-feature">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path d="M9 12L11 14L15 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
                  </svg>
                  Interactive Heatmaps & Visualizations
                </div>
                <div className="hero-feature">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path d="M9 12L11 14L15 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
                  </svg>
                  Individual indicator performance across India
                </div>
                <div className="hero-feature">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path d="M9 12L11 14L15 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
                  </svg>
                  Fast Performance: Maps load &lt;2s, Search &lt;1s
                </div>
              </div>
              <div className="hero-buttons">
                <button className="cta-button primary"
                onClick={() => navigate('/sdg-selection')}
                >
                  <span>Explore SDG Dashboard</span>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              </div>
            </div>
            <div className="hero-visual">
              <IndiaHeatmap 
                width={450}
                height={300}
                showLegend={true}
                showTooltip={true}
                title="SDG Performance Across India"
                compact={false}
                tooltipId="hero-map-tooltip"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Quick Stats Section */}
      <section className="stats-section">
        <div className="stats-container">
          <h2 className="stats-title">Platform Overview</h2>
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
                  <path d="M3 13H11L7 9L11 5H3V13Z" fill="currentColor"/>
                  <path d="M13 5L17 9L13 13H21V5H13Z" fill="currentColor"/>
                  <path d="M3 19H11L7 15L11 11H3V19Z" fill="currentColor"/>
                  <path d="M13 11L17 15L13 19H21V11H13Z" fill="currentColor"/>
                </svg>
              </div>
              <div className="stat-number">20+</div>
              <div className="stat-label">SDG Indicators</div>
              <div className="stat-description">Comprehensive development metrics</div>
            </div>

            <div className="stat-card">
              <div className="stat-icon">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <div className="stat-number">36</div>
              <div className="stat-label">States & UTs</div>
              <div className="stat-description">Complete coverage of India</div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2L13.09 8.26L22 9L13.09 9.74L12 16L10.91 9.74L2 9L10.91 8.26L12 2Z" fill="currentColor"/>
                </svg>
              </div>
              <div className="stat-number">7</div>
              <div className="stat-label">SDG Goals</div>
              <div className="stat-description">UN Sustainable Development Goals</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="features-container">
          <div className="features-header">
            <h2>Explore India's Development Journey</h2>
            <p>Comprehensive insights into sustainable development progress across the nation</p>
          </div>
          
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">
                <svg width="50" height="50" viewBox="0 0 24 24" fill="none">
                  <path d="M21 16V8C20.9996 7.64927 20.9071 7.30481 20.7315 7.00116C20.556 6.69751 20.3037 6.44536 20 6.27L13 2.27C12.696 2.09446 12.3511 2.00205 12 2.00205C11.6489 2.00205 11.304 2.09446 11 2.27L4 6.27C3.69626 6.44536 3.44398 6.69751 3.26846 7.00116C3.09294 7.30481 3.00036 7.64927 3 8V16C3.00036 16.3507 3.09294 16.6952 3.26846 16.9988C3.44398 17.3025 3.69626 17.5546 4 17.73L11 21.73C11.304 21.9055 11.6489 21.9979 12 21.9979C12.3511 21.9979 12.696 21.9055 13 21.73L20 17.73C20.3037 17.5546 20.556 17.3025 20.7315 16.9988C20.9071 16.6952 20.9996 16.3507 21 16Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <polyline points="7.5,4.21 12,6.81 16.5,4.21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <polyline points="7.5,19.79 7.5,14.6 3,12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <polyline points="21,12 16.5,14.6 16.5,19.79" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <polyline points="12,6.81 12,12.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <h3>Interactive Heatmaps</h3>
              <p>Visualize development indicators across Indian states with intuitive color-coded maps and detailed tooltips.</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">
                <svg width="50" height="50" viewBox="0 0 24 24" fill="none">
                  <path d="M3 3V21H21V3H3Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M9 9L15 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M15 9L9 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <h3>Individual Indicator Performance</h3>
              <p> Find out performance of different indicators across various SDG's across different states and regions.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Platform Functionality Preview */}
      <section className="functionality-section">
        <div className="functionality-container">
          <div className="functionality-header">
            <h2>Powerful Visualization Tools</h2>
            <p>Experience interactive data exploration with state-of-the-art visualization capabilities</p>
          </div>
          
          <div className="functionality-grid">
            <div className="functionality-item">
              <div className="functionality-visual">
                <IndiaHeatmap 
                  width={400}
                  height={280}
                  showLegend={true}
                  showTooltip={true}
                  title="Interactive State-wise Visualization"
                  compact={false}
                  tooltipId="functionality-map-tooltip"
                />
              </div>
              <div className="functionality-content">
                <h3>Interactive Heatmaps</h3>
                <p>Hover over states to see detailed SDG indicator values with contextual tooltips. Click to drill down for more information .</p>
                <ul>
                  <li>Real-time hover tooltips</li>
                  <li>Color-coded performance indicators</li>
                  <li>One-click state drill-down</li>
                </ul>
              </div>
            </div>

            <div className="functionality-item">
              <div className="functionality-visual">
                <div className="mock-chart">
                  <div className="chart-title">Multi-Year Indicator Progression</div>
                  <div className="chart-area">
                    <svg viewBox="0 0 300 150" className="trend-chart">
                      {/* Background gradient */}
                      <defs>
                        <linearGradient id="bgGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                          <stop offset="0%" style={{stopColor: '#1e3a26', stopOpacity: 1}} />
                          <stop offset="100%" style={{stopColor: '#2d5535', stopOpacity: 1}} />
                        </linearGradient>
                        <linearGradient id="trendGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" style={{stopColor: '#0e7490', stopOpacity: 1}} />
                          <stop offset="50%" style={{stopColor: '#047857', stopOpacity: 1}} />
                          <stop offset="100%" style={{stopColor: '#b91c1c', stopOpacity: 1}} />
                        </linearGradient>
                        <linearGradient id="areaGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                          <stop offset="0%" style={{stopColor: '#047857', stopOpacity: 0.8}} />
                          <stop offset="100%" style={{stopColor: '#047857', stopOpacity: 0.2}} />
                        </linearGradient>
                      </defs>
                      
                      {/* Dark Background */}
                      <rect x="0" y="0" width="300" height="150" fill="url(#bgGradient)"/>
                      
                      {/* Grid lines with bright color */}
                      <line x1="20" y1="30" x2="280" y2="30" stroke="#34d399" strokeWidth="2" opacity="0.8"/>
                      <line x1="20" y1="60" x2="280" y2="60" stroke="#34d399" strokeWidth="2" opacity="0.8"/>
                      <line x1="20" y1="90" x2="280" y2="90" stroke="#34d399" strokeWidth="2" opacity="0.8"/>
                      <line x1="20" y1="120" x2="280" y2="120" stroke="#34d399" strokeWidth="2" opacity="0.8"/>
                      
                      {/* Area fill under the line */}
                      <polygon points="30,110 90,95 150,75 210,55 270,35 270,130 30,130" 
                               fill="url(#areaGradient)"/>
                      
                      {/* Main trend line with gradient */}
                      <polyline points="30,110 90,95 150,75 210,55 270,35" 
                               stroke="url(#trendGradient)" strokeWidth="6" fill="none"
                               strokeLinecap="round" strokeLinejoin="round"/>
                      
                      {/* Data points with vibrant colors */}
                      <circle cx="30" cy="110" r="10" fill="#0891b2" stroke="#fff" strokeWidth="4">
                        <animate attributeName="r" values="10;12;10" dur="2s" repeatCount="indefinite"/>
                      </circle>
                      <circle cx="90" cy="95" r="10" fill="#0e7490" stroke="#fff" strokeWidth="4">
                        <animate attributeName="r" values="10;12;10" dur="2s" begin="0.2s" repeatCount="indefinite"/>
                      </circle>
                      <circle cx="150" cy="75" r="10" fill="#059669" stroke="#fff" strokeWidth="4">
                        <animate attributeName="r" values="10;12;10" dur="2s" begin="0.4s" repeatCount="indefinite"/>
                      </circle>
                      <circle cx="210" cy="55" r="10" fill="#047857" stroke="#fff" strokeWidth="4">
                        <animate attributeName="r" values="10;12;10" dur="2s" begin="0.6s" repeatCount="indefinite"/>
                      </circle>
                      <circle cx="270" cy="35" r="10" fill="#dc2626" stroke="#fff" strokeWidth="4">
                        <animate attributeName="r" values="10;12;10" dur="2s" begin="0.8s" repeatCount="indefinite"/>
                      </circle>
                      
                      {/* Value labels on points with dark background */}
                      <rect x="21" y="96" width="18" height="16" fill="#0c4a6e" rx="4" opacity="1"/>
                      <text x="30" y="108" fontSize="11" fill="#ffffff" fontWeight="900" textAnchor="middle">58</text>
                      
                      <rect x="81" y="81" width="18" height="16" fill="#0c4a6e" rx="4" opacity="1"/>
                      <text x="90" y="93" fontSize="11" fill="#ffffff" fontWeight="900" textAnchor="middle">65</text>
                      
                      <rect x="141" y="61" width="18" height="16" fill="#064e3b" rx="4" opacity="1"/>
                      <text x="150" y="73" fontSize="11" fill="#ffffff" fontWeight="900" textAnchor="middle">74</text>
                      
                      <rect x="201" y="41" width="18" height="16" fill="#064e3b" rx="4" opacity="1"/>
                      <text x="210" y="53" fontSize="11" fill="#ffffff" fontWeight="900" textAnchor="middle">82</text>
                      
                      <rect x="261" y="21" width="18" height="16" fill="#7f1d1d" rx="4" opacity="1"/>
                      <text x="270" y="33" fontSize="11" fill="#ffffff" fontWeight="900" textAnchor="middle">91</text>
                      
                      {/* Year labels with bright color */}
                      <text x="30" y="145" fontSize="13" fill="#d1fae5" fontWeight="800" textAnchor="middle">2019</text>
                      <text x="90" y="145" fontSize="13" fill="#d1fae5" fontWeight="800" textAnchor="middle">2020</text>
                      <text x="150" y="145" fontSize="13" fill="#d1fae5" fontWeight="800" textAnchor="middle">2021</text>
                      <text x="210" y="145" fontSize="13" fill="#d1fae5" fontWeight="800" textAnchor="middle">2022</text>
                      <text x="270" y="145" fontSize="13" fill="#d1fae5" fontWeight="800" textAnchor="middle">2023</text>
                      
                      {/* Trend arrow indicator */}
                      <path d="M 250 42 L 270 36 L 263 51 Z" fill="#ef4444" opacity="1" stroke="#fff" strokeWidth="2">
                        <animateTransform attributeName="transform" type="translate" 
                                        values="0,0; 0,-5; 0,0" dur="1.5s" repeatCount="indefinite"/>
                      </path>
                    </svg>
                  </div>
                </div>
              </div>
              <div className="functionality-content">
                <h3>Trend Analysis & Progression</h3>
                <p>Track how indicators evolve over time with detailed trend analysis. Compare state-wise progress and identify patterns in development across multiple years.</p>
                <ul>
                  <li>Multi-year trend visualization</li>
                  <li>State vs. National average comparison</li>
                  <li>Key insights and percentage changes</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* User Personas Section */}
      <section className="personas-section">
        <div className="personas-container">
          <div className="personas-header">
            <h2>Built for Everyone</h2>
            <p>Designed to serve diverse user needs across policy, research, education, and civic engagement</p>
          </div>
          
          <div className="personas-grid">
            <div className="persona-card">
              <div className="persona-icon">
                <svg width="50" height="50" viewBox="0 0 24 24" fill="none">
                  <path d="M19 21V19C19 17.1362 18.2625 15.3488 16.9497 14.0361C15.637 12.7234 13.8496 12 12 12C10.1504 12 8.36301 12.7234 7.05025 14.0361C5.7375 15.3488 5 17.1362 5 19V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <circle cx="12" cy="7" r="4" stroke="currentColor" strokeWidth="2"/>
                  <path d="M2 21H4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  <path d="M20 21H22" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </div>
              <h3>Policymakers</h3>
              <p>"Compare literacy rates across states to identify intervention priorities and track policy impact over time."</p>
              <div className="persona-features">
                <span>State Comparisons</span>
                <span>Policy Impact Tracking</span>
                <span>Performance Benchmarks</span>
              </div>
            </div>

            <div className="persona-card">
              <div className="persona-icon">
                <svg width="50" height="50" viewBox="0 0 24 24" fill="none">
                  <path d="M22 10V6C22 5.46957 21.7893 4.96086 21.4142 4.58579C21.0391 4.21071 20.5304 4 20 4H4C3.46957 4 2.96086 4.21071 2.58579 4.58579C2.21071 4.96086 2 5.46957 2 6V10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M7 20H17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M12 16V20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <h3>Students & Researchers</h3>
              <p>"Access historical trends and detailed datasets for academic research and understanding development patterns."</p>
              <div className="persona-features">
                <span>Historical Data</span>
                <span>Research Tools</span>
                <span>Trend Analysis</span>
              </div>
            </div>

            <div className="persona-card">
              <div className="persona-icon">
                <svg width="50" height="50" viewBox="0 0 24 24" fill="none">
                  <path d="M17 21V19C17 17.9391 16.5786 16.9217 15.8284 16.1716C15.0783 15.4214 14.0609 15 13 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <circle cx="9" cy="7" r="4" stroke="currentColor" strokeWidth="2"/>
                  <path d="M23 21V19C23 18.1645 22.7155 17.3541 22.2094 16.7024C21.7033 16.0506 20.9983 15.5933 20.2 15.4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M16 3.13C16.8604 3.35031 17.623 3.85071 18.1676 4.55232C18.7122 5.25392 19.0078 6.11683 19.0078 7.005C19.0078 7.89318 18.7122 8.75608 18.1676 9.45769C17.623 10.1593 16.8604 10.6597 16 10.88" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <h3>NGO Researchers</h3>
              <p>"Browse NGOs by state and sector to identify opportunities and understand landscape."</p>
              <div className="persona-features">
                <span>NGO Discovery</span>
                <span>Sector Filtering</span>
                <span>Contact Information</span>
              </div>
            </div>

            <div className="persona-card">
              <div className="persona-icon">
                <svg width="50" height="50" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
                  <path d="M9.09 9C9.3251 8.33167 9.78915 7.76811 10.4 7.40913C11.0108 7.05016 11.7289 6.91894 12.4272 7.03871C13.1255 7.15849 13.7588 7.52152 14.2151 8.06353C14.6713 8.60553 14.9211 9.29152 14.92 10C14.92 12 11.92 13 11.92 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M12 17H12.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <h3>Citizens</h3>
              <p>"Understand what SDG indicators mean and how my state is performing compared to national averages."</p>
              <div className="persona-features">
                <span>Indicator Explanations</span>
                <span>State Rankings</span>
                <span>Easy Navigation</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Performance & Technical Highlights */}
      <section className="performance-section">
        <div className="performance-container">
          <div className="performance-header">
            <h2>Built for Performance</h2>
            <p>Optimized for speed, accessibility, and reliability across all devices</p>
          </div>
          
          <div className="performance-grid">
            <div className="performance-metric">
              <div className="metric-icon">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
                  <polyline points="12,6 12,12 16,14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <div className="metric-value">&lt;2s</div>
              <div className="metric-label">Map Load Time</div>
            </div>
            
            <div className="performance-metric">
              <div className="metric-icon">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
                  <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="2"/>
                  <path d="M21 21L16.65 16.65" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <div className="metric-value">&lt;1s</div>
              <div className="metric-label">Search Response</div>
            </div>
            
            <div className="performance-metric">
              <div className="metric-icon">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
                  <rect x="2" y="3" width="20" height="14" rx="2" ry="2" stroke="currentColor" strokeWidth="2"/>
                  <line x1="8" y1="21" x2="16" y2="21" stroke="currentColor" strokeWidth="2"/>
                  <line x1="12" y1="17" x2="12" y2="21" stroke="currentColor" strokeWidth="2"/>
                </svg>
              </div>
              <div className="metric-value">100%</div>
              <div className="metric-label">Responsive Design</div>
            </div>
            
            <div className="performance-metric">
              <div className="metric-icon">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
                  <path d="M9 12L11 14L15 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" strokeWidth="2"/>
                </svg>
              </div>
              <div className="metric-value">WCAG</div>
              <div className="metric-label">Accessibility</div>
            </div>
          </div>

          <div className="tech-stack">
            <h3>Powered by Modern Technology</h3>
            <div className="tech-items">
              <span className="tech-item">React</span>
              <span className="tech-item">Leaflet Maps</span>
              <span className="tech-item">Chart.js</span>
              <span className="tech-item">Responsive CSS</span>
              <span className="tech-item">Progressive Web App</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer-section">
        <div className="footer-container">
          <div className="footer-content">
            <div className="footer-column">
              <div className="footer-logo">
                <h3>SDG India</h3>
                <p>Visualizing India's journey towards Sustainable Development Goals</p>
              </div>
              <div className="footer-social">
                <a href="https://twitter.com/sdgindia" target="_blank" rel="noopener noreferrer" aria-label="Follow us on Twitter">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M23 3C22.0424 3.67548 20.9821 4.19211 19.86 4.53C19.2577 3.83751 18.4573 3.34669 17.567 3.12393C16.6767 2.90116 15.7395 2.957 14.8821 3.28445C14.0247 3.61191 13.2884 4.19439 12.773 4.95372C12.2575 5.71305 11.9877 6.61553 12 7.53V8.53C10.2426 8.57557 8.50127 8.18581 6.93101 7.39624C5.36074 6.60667 4.01032 5.43666 3 4C3 4 -1 13 8 17C5.94053 18.398 3.48716 19.099 1 19C10 24 21 19 21 7.5C20.9991 7.22145 20.9723 6.94359 20.92 6.67C21.9406 5.66349 22.6608 4.39271 23 3V3Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </a>
                <a href="https://linkedin.com/company/sdgindia" target="_blank" rel="noopener noreferrer" aria-label="Connect with us on LinkedIn">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M16 8C18.5913 8 20.1174 8.63214 21.2426 9.75736C22.3679 10.8826 23 12.4087 23 15V21H19V15C19 14.0696 18.6313 13.1775 17.9749 12.5251C17.3185 11.8726 16.4283 11.5 15.5 11.5C14.5717 11.5 13.6815 11.8726 13.0251 12.5251C12.3687 13.1775 12 14.0696 12 15V21H8V15C8 12.4087 8.63214 10.8826 9.75736 9.75736C10.8826 8.63214 12.4087 8 15 8H16Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <rect x="2" y="9" width="4" height="12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <circle cx="4" cy="4" r="2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </a>
                <a href="https://github.com/sdgindia" target="_blank" rel="noopener noreferrer" aria-label="View our code on GitHub">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M15 22V18C15.1392 16.7473 14.78 15.4901 14 14.5C17 14.5 20 12.5 20 9C20.08 7.75 19.73 6.52 19 5.5C19.28 4.35 19.28 3.15 19 2C19 2 18 2 16 3.5C13.36 3 10.64 3 8 3.5C6 2 5 2 5 2C4.7 3.15 4.7 4.35 5 5.5C4.27 6.52 3.92 7.75 4 9C4 12.5 7 14.5 10 14.5C9.61 14.99 9.32 15.55 9.15 16.15C8.98 16.75 8.93 17.38 9 18V22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M9 18C4.49 20 4 16 2 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </a>
              </div>
            </div>
            
            <div className="footer-column">
              <h4>Platform</h4>
              <ul>
                <li><a href="#dashboard">SDG Dashboard</a></li>
                <li><a href="#state-profiles">Indicator Performance</a></li>
                <li><a href="#indicators">Multiple Indicators</a></li>
              </ul>
            </div>
            
            <div className="footer-column">
              <h4>Resources</h4>
              <ul>
                <li><a href="#methodology">Methodology</a></li>
                <li><a href="#data-sources">Data Sources</a></li>
                <li><a href="#api">API Documentation</a></li>
                <li><a href="#downloads">Downloads</a></li>
              </ul>
            </div>
            
            <div className="footer-column">
              <h4>Support</h4>
              <ul>
                <li><a href="#help">Help Center</a></li>
                <li><a href="#contact">Contact Us</a></li>
                <li><a href="#feedback">Feedback</a></li>
                <li><a href="#privacy">Privacy Policy</a></li>
              </ul>
            </div>
          </div>
          
          <div className="footer-bottom">
            <div className="footer-copyright">
              <p>&copy; 2025 SDG India Visualizer. Built to support India's Sustainable Development Goals.</p>
            </div>
            <div className="footer-credits">
              <p>Data sources: NITI Aayog, NFHS, Census of India, NGO Darpan</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;