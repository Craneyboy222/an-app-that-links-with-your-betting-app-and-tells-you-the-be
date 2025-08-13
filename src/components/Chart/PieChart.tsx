import React from 'react';
import { Pie } from 'react-chartjs-2';
import 'chart.js/auto';
import { useMemo } from 'react';
import { ChartData, ChartOptions } from 'chart.js';
import { useSelector } from 'react-redux';
import { RootState } from '../../redux/store';

interface PieChartProps {
  data: number[];
  labels: string[];
  title: string;
}

const PieChart: React.FC<PieChartProps> = ({ data, labels, title }) => {
  const theme = useSelector((state: RootState) => state.theme);

  const chartData: ChartData<'pie'> = useMemo(() => {
    return {
      labels,
      datasets: [
        {
          data,
          backgroundColor: [
            '#FF6384',
            '#36A2EB',
            '#FFCE56',
            '#4BC0C0',
            '#9966FF',
            '#FF9F40',
            '#FFCD56',
          ],
          hoverBackgroundColor: [
            '#FF6384',
            '#36A2EB',
            '#FFCE56',
            '#4BC0C0',
            '#9966FF',
            '#FF9F40',
            '#FFCD56',
          ],
        },
      ],
    };
  }, [data, labels]);

  const options: ChartOptions<'pie'> = {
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
            let label = context.label || '';
            let value = context.raw || 0;
            return `${label}: ${value}%`;
          },
        },
      },
    },
  };

  return <Pie data={chartData} options={options} role="img" aria-label={`Pie chart showing ${title}`} />;
};

export default PieChart;
