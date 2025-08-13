import React from 'react';
import { Line } from 'react-chartjs-2';
import 'chart.js/auto';
import { useMemo } from 'react';
import { ChartData, ChartOptions } from 'chart.js';
import { useSelector } from 'react-redux';
import { RootState } from '../../redux/store';

interface AreaChartProps {
  data: number[];
  labels: string[];
  title: string;
}

const AreaChart: React.FC<AreaChartProps> = ({ data, labels, title }) => {
  const theme = useSelector((state: RootState) => state.theme);

  const chartData: ChartData<'line'> = useMemo(() => {
    return {
      labels,
      datasets: [
        {
          label: title,
          data,
          fill: true,
          backgroundColor: 'rgba(75,192,192,0.2)',
          borderColor: 'rgba(75,192,192,1)',
          pointBackgroundColor: '#fff',
          pointBorderColor: 'rgba(75,192,192,1)',
          pointHoverBackgroundColor: 'rgba(75,192,192,1)',
          pointHoverBorderColor: 'rgba(220,220,220,1)',
        },
      ],
    };
  }, [data, labels, title]);

  const options: ChartOptions<'line'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          color: theme === 'dark' ? '#ffffff' : '#000000',
        },
      },
      title: {
        display: true,
        text: title,
        color: theme === 'dark' ? '#ffffff' : '#000000',
      },
      tooltip: {
        callbacks: {
          label: function (context) {
            let label = context.dataset.label || '';
            let value = context.raw || 0;
            return `${label}: ${value}`;
          },
        },
      },
    },
    scales: {
      x: {
        ticks: {
          color: theme === 'dark' ? '#ffffff' : '#000000',
        },
      },
      y: {
        ticks: {
          color: theme === 'dark' ? '#ffffff' : '#000000',
        },
      },
    },
  };

  return <Line data={chartData} options={options} role="img" aria-label={`Area chart showing ${title}`} />;
};

export default AreaChart;
