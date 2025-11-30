// GraphCard.tsx
import React from 'react';
import Plot from 'react-plotly.js';
import type { GraphCardProps } from './GraphCardProps';

export const GraphCard: React.FC<GraphCardProps> = ({
  id,
  title,
  data,
  layout,
  config,
  loading,
  errorMessage,
}) => {
  if (loading) {
    return (
      <div className="rounded-md border p-4">
        <h2 className="text-sm font-semibold mb-2">{title}</h2>
        <p className="text-xs text-gray-500">Loading…</p>
      </div>
    );
  }

  if (errorMessage) {
    return (
      <div className="rounded-md border p-4 border-red-300 bg-red-50">
        <h2 className="text-sm font-semibold mb-2">{title}</h2>
        <p className="text-xs text-red-600">{errorMessage}</p>
      </div>
    );
  }

  return (
    <div className="rounded-md border p-4">
      <h2 className="text-sm font-semibold mb-2">{title}</h2>
      <Plot
        data={data}
        layout={{
          autosize: true,
          margin: { t: 32, r: 16, b: 32, l: 40 },
          ...layout,
        }}
        config={{
          displaylogo: false,
          responsive: true,
          ...config,
        }}
        style={{ width: '100%', height: '100%' }}
        useResizeHandler
        divId={id}
      />
    </div>
  );
};
