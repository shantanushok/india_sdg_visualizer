import React from 'react';
import { ComposableMap, Geographies, Geography } from 'react-simple-maps';
import { scaleQuantile } from 'd3-scale';
import { Tooltip } from 'react-tooltip';
import LinearGradient from './LinearGradient';
import './IndiaHeatmap.css';

const INDIA_TOPO_JSON = require('../india.topo.json');

const PROJECTION_CONFIG = {
  scale: 750, // Changed from 550 to 750
  center: [78.9629, 22.5937] // always in [East Latitude, North Longitude]
};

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
  default: { outline: 'none' },
  hover: {
    fill: '#4a7c59',
    transition: 'all 250ms',
    outline: 'none',
    cursor: 'pointer'
  },
  pressed: { outline: 'none' }
};

// Map state names to TopoJSON IDs
const stateNameToId = {
  "Andhra Pradesh": "AP",
  "Arunachal Pradesh": "AR",
  "Assam": "AS",
  "Bihar": "BR",
  "Chhattisgarh": "CT",
  "Goa": "GA",
  "Gujarat": "GJ",
  "Haryana": "HR",
  "Himachal Pradesh": "HP",
  "Jharkhand": "JH",
  "Karnataka": "KA",
  "Kerala": "KL",
  "Madhya Pradesh": "MP",
  "Maharashtra": "MH",
  "Manipur": "MN",
  "Meghalaya": "ML",
  "Mizoram": "MZ",
  "Nagaland": "NL",
  "Odisha": "OR",
  "Punjab": "PB",
  "Rajasthan": "RJ",
  "Sikkim": "SK",
  "Tamil Nadu": "TN",
  "Telangana": "TG",
  "Tripura": "TR",
  "Uttarakhand": "UT",
  "Uttar Pradesh": "UP",
  "West Bengal": "WB",
  "Andaman and Nicobar Islands": "AN",
  "Andaman & Nicobar Islands": "AN",
  "Chandigarh": "CH",
  "Dadra and Nagar Haveli": "DN",
  "Dadra & Nagar Haveli and Daman & Diu": "DD",
  "Daman and Diu": "DD",
  "Delhi": "DL",
  "Jammu and Kashmir": "JK",
  "Jammu & Kashmir": "JK",
  "Ladakh": "LA",
  "Lakshadweep": "LD",
  "Puducherry": "PY"
};

const DynamicMap = ({
  data = [],
  valueKey = "indicator_value",
  stateKey = "state",
  indicatorKey = "indicator_name",
  width = 900,  
  height = 600, 
  showLegend = true,
  showTooltip = true,
  title = "SDG Indicator Heatmap",
  compact = false,
  tooltipId = "map-tooltip"
}) => {
  console.log("IndiaHeatmap received data:", data);

  // Prepare data: add id and value fields for each state
  const preparedData = data
    .filter(d => d[stateKey] && stateNameToId[d[stateKey]]) // Only include valid states
    .map(d => ({
      id: stateNameToId[d[stateKey]],
      state: d[stateKey],
      value: d[valueKey],
      indicator: d[indicatorKey] || 'SDG Indicator'
    }));

  console.log("IndiaHeatmap prepared data:", preparedData);

  // Handle empty data
  if (preparedData.length === 0) {
    return (
      <div className="india-heatmap-container">
        <p>No data available to display</p>
      </div>
    );
  }

  // For color scaling
  const values = preparedData.map(d => d.value).filter(v => typeof v === 'number' && !isNaN(v));
  const minValue = Math.min(...values);
  const maxValue = Math.max(...values);

  const gradientData = {
    fromColor: COLOR_RANGE[0],
    toColor: COLOR_RANGE[COLOR_RANGE.length - 1],
    min: minValue,
    max: maxValue
  };

  const colorScale = scaleQuantile()
    .domain(values)
    .range(COLOR_RANGE);

  const getRank = (value) => {
    const sortedData = [...preparedData].sort((a, b) => b.value - a.value);
    return sortedData.findIndex(item => item.value === value) + 1;
  };

  const onClick = (geo, current) => {
    return () => {
      if (current) {
        const rank = getRank(current.value);
        const message = `${geo.properties.name}\n${current.indicator}: ${current.value}\nRank: ${rank} out of ${preparedData.length}`;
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
                const current = preparedData.find(s => s.id === geo.id);
                return (
                  <Geography
                    key={geo.rsmKey}
                    geography={geo}
                    fill={current ? colorScale(current.value) : DEFAULT_COLOR}
                    style={geographyStyle}
                    onClick={onClick(geo, current)}
                    data-tooltip-id={tooltipId}
                    data-tooltip-content={
                      current
                        ? `${geo.properties.name}: ${current.value}`
                        : geo.properties.name
                    }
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

export default DynamicMap;