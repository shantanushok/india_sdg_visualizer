import React, { useState } from 'react';
import { ComposableMap, Geographies, Geography } from 'react-simple-maps';
import { scaleQuantile } from 'd3-scale';
import { Tooltip } from 'react-tooltip';
import LinearGradient from './LinearGradient';
import './IndiaHeatmap.css';

const INDIA_TOPO_JSON = require('../india.topo.json');

const PROJECTION_CONFIG = {
  scale: 550, // Increased from 350 to 550 for larger map size
  center: [78.9629, 22.5937] // always in [East Latitude, North Longitude]
};

// Green variants for SDG theme
const COLOR_RANGE = [
  '#ecfdf3',
  '#d1fae5',
  '#a7f3d0',
  '#6ee7b7',
  '#34d399',
  '#10b981',
  '#059669',
  '#047857',
  '#065f46'
];

const DEFAULT_COLOR = '#f3f4f6';

const geographyStyle = {
  default: {
    outline: 'none'
  },
  hover: {
    fill: '#4a7c59',
    transition: 'all 250ms',
    outline: 'none',
    cursor: 'pointer'
  },
  pressed: {
    outline: 'none'
  }
};

// Sample SDG data - Literacy Rate (%)
const getSampleSDGData = () => {
  return [
    { id: 'AP', state: 'Andhra Pradesh', value: 67.4, indicator: 'Literacy Rate' },
    { id: 'AR', state: 'Arunachal Pradesh', value: 65.4, indicator: 'Literacy Rate' },
    { id: 'AS', state: 'Assam', value: 72.2, indicator: 'Literacy Rate' },
    { id: 'BR', state: 'Bihar', value: 61.8, indicator: 'Literacy Rate' },
    { id: 'CT', state: 'Chhattisgarh', value: 70.3, indicator: 'Literacy Rate' },
    { id: 'GA', state: 'Goa', value: 88.7, indicator: 'Literacy Rate' },
    { id: 'GJ', state: 'Gujarat', value: 78.0, indicator: 'Literacy Rate' },
    { id: 'HR', state: 'Haryana', value: 75.6, indicator: 'Literacy Rate' },
    { id: 'HP', state: 'Himachal Pradesh', value: 82.8, indicator: 'Literacy Rate' },
    { id: 'JH', state: 'Jharkhand', value: 66.4, indicator: 'Literacy Rate' },
    { id: 'KA', state: 'Karnataka', value: 75.4, indicator: 'Literacy Rate' },
    { id: 'KL', state: 'Kerala', value: 94.0, indicator: 'Literacy Rate' },
    { id: 'MP', state: 'Madhya Pradesh', value: 69.3, indicator: 'Literacy Rate' },
    { id: 'MH', state: 'Maharashtra', value: 82.3, indicator: 'Literacy Rate' },
    { id: 'MN', state: 'Manipur', value: 79.2, indicator: 'Literacy Rate' },
    { id: 'ML', state: 'Meghalaya', value: 74.4, indicator: 'Literacy Rate' },
    { id: 'MZ', state: 'Mizoram', value: 91.3, indicator: 'Literacy Rate' },
    { id: 'NL', state: 'Nagaland', value: 79.6, indicator: 'Literacy Rate' },
    { id: 'OR', state: 'Odisha', value: 72.9, indicator: 'Literacy Rate' },
    { id: 'PB', state: 'Punjab', value: 75.8, indicator: 'Literacy Rate' },
    { id: 'RJ', state: 'Rajasthan', value: 66.1, indicator: 'Literacy Rate' },
    { id: 'SK', state: 'Sikkim', value: 81.4, indicator: 'Literacy Rate' },
    { id: 'TN', state: 'Tamil Nadu', value: 80.1, indicator: 'Literacy Rate' },
    { id: 'TG', state: 'Telangana', value: 66.5, indicator: 'Literacy Rate' },
    { id: 'TR', state: 'Tripura', value: 87.2, indicator: 'Literacy Rate' },
    { id: 'UT', state: 'Uttarakhand', value: 78.8, indicator: 'Literacy Rate' },
    { id: 'UP', state: 'Uttar Pradesh', value: 67.7, indicator: 'Literacy Rate' },
    { id: 'WB', state: 'West Bengal', value: 76.3, indicator: 'Literacy Rate' },
    { id: 'AN', state: 'Andaman and Nicobar Islands', value: 86.6, indicator: 'Literacy Rate' },
    { id: 'CH', state: 'Chandigarh', value: 86.0, indicator: 'Literacy Rate' },
    { id: 'DN', state: 'Dadra and Nagar Haveli', value: 76.2, indicator: 'Literacy Rate' },
    { id: 'DD', state: 'Daman and Diu', value: 87.1, indicator: 'Literacy Rate' },
    { id: 'DL', state: 'Delhi', value: 86.2, indicator: 'Literacy Rate' },
    { id: 'JK', state: 'Jammu and Kashmir', value: 67.2, indicator: 'Literacy Rate' },
    { id: 'LA', state: 'Ladakh', value: 73.2, indicator: 'Literacy Rate' },
    { id: 'LD', state: 'Lakshadweep', value: 91.8, indicator: 'Literacy Rate' },
    { id: 'PY', state: 'Puducherry', value: 85.8, indicator: 'Literacy Rate' }
  ];
};

const IndiaHeatmap = ({ 
  width = 900,  // Increased from 600 to 900 for larger map width
  height = 600, // Increased from 400 to 600 for larger map height
  showLegend = true, 
  showTooltip = true, 
  title = "Literacy Rate Across India",
  compact = false,
  tooltipId = "map-tooltip"
}) => {
  const [data] = useState(getSampleSDGData());

  const gradientData = {
    fromColor: COLOR_RANGE[0],
    toColor: COLOR_RANGE[COLOR_RANGE.length - 1],
    min: Math.min(...data.map(d => d.value)),
    max: Math.max(...data.map(d => d.value))
  };
    
  const colorScale = scaleQuantile()
    .domain(data.map(d => d.value))
    .range(COLOR_RANGE);

  const getRank = (value) => {
    const sortedData = [...data].sort((a, b) => b.value - a.value);
    return sortedData.findIndex(item => item.value === value) + 1;
  };

  const onClick = (geo, current) => {
    return () => {
      if (current) {
        const rank = getRank(current.value);
        const message = `${geo.properties.name}\n${current.indicator}: ${current.value}%\nRank: ${rank} out of ${data.length}`;
        alert(message);
      }
    };
  };

  return (
    <div className="india-heatmap-container">
      {!compact && title && (
        <h3 className="heatmap-title">{title}</h3>
      )}
      
      {showTooltip && (
        <Tooltip 
          id={tooltipId}
          place="top"
          style={{
            backgroundColor: '#333',
            color: 'white',
            borderRadius: '8px',
            padding: '8px 12px',
            fontSize: '0.9rem',
            fontWeight: '500',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.3)',
            zIndex: 9999
          }}
        />
      )}
      
      <div className="map-wrapper">
        <ComposableMap
          projectionConfig={PROJECTION_CONFIG}
          projection="geoMercator"
          width={width}
          height={height}
        >
          <Geographies geography={INDIA_TOPO_JSON}>
            {({ geographies }) =>
              geographies.map(geo => {
                const current = data.find(s => s.id === geo.id);
                return (
                  <Geography
                    key={geo.rsmKey}
                    geography={geo}
                    fill={current ? colorScale(current.value) : DEFAULT_COLOR}
                    style={geographyStyle}
                    onClick={onClick(geo, current)}
                    data-tooltip-id={tooltipId}
                    data-tooltip-content={current ? `${geo.properties.name}: ${current.value}%` : geo.properties.name}
                  />
                );
              })
            }
          </Geographies>
        </ComposableMap>
      </div>
      
      {showLegend && (
        <div className="legend-container">
          <LinearGradient data={gradientData} />
          <div className="legend-labels">
            {/* Display min percentage value with Low Performance label */}
            <span className="legend-label">Low Performance ({Math.round(gradientData.min)}%)</span>
            {/* Display max percentage value with High Performance label */}
            <span className="legend-label">High Performance ({Math.round(gradientData.max)}%)</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default IndiaHeatmap;