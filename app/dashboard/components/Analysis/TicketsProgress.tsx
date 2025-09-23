import React, { useRef } from "react";
import moment from "moment";
import { Line } from "react-chartjs-2";
import ChartCard from "./Chart/ChartCard";
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend } from "chart.js";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);
type Props = {
  data: {
    raffles: Array<number>;
    lotteries: Array<number>;
  };
};

const dateRange = 7;
const labels: Array<string> = [];
for (let i = 1; i <= dateRange; i++) {
  const date = new Date();
  date.setHours(0, 0, 0, 0);
  const daysBack = dateRange - i;
  date.setDate(date.getDate() - daysBack);
  labels.push(moment(date).format("dddd"));
}

function TicketsProgress({ data: { raffles, lotteries } }: Props) {
  const options = useRef({
    responsive: true,
    interaction: {
      mode: "index" as const,
      intersect: false,
    },
    // plugins: {
    //   title: {
    //     display: true,
    //     text: 'Last 7 days progress',
    //   },
    // },
    scales: {
      y: {
        type: "linear" as const,
        display: true,
        position: "left" as const,
      },
      y1: {
        type: "linear" as const,
        display: true,
        position: "right" as const,
        grid: {
          drawOnChartArea: false,
        },
      },
    },
  });

  const data = useRef({
    labels,
    datasets: [
      {
        label: "Lotteries",
        data: lotteries,
        borderColor: "rgb(255, 99, 132)",
        backgroundColor: "rgba(255, 99, 132, 0.5)",
        yAxisID: "y",
        tension: 0.3,
      },
      {
        label: "Raffles",
        data: raffles,
        borderColor: "rgb(53, 162, 235)",
        backgroundColor: "rgba(53, 162, 235, 0.5)",
        yAxisID: "y1",
        tension: 0.3,
      },
    ],
  });

  return (
    <ChartCard title={"Last 7 days Lotteries/Raffles tickets purchase analysis"}>
      <Line
        options={{
          responsive: true,
          interaction: {
            mode: "index" as const,
            intersect: false,
          },
          // stacked: false,
          // plugins: {
          //   title: {
          //     display: true,
          //     text: 'Last 7 days progress',
          //   },
          // },
          scales: {
            y: {
              type: "linear" as const,
              display: true,
              position: "left" as const,
              min: 0,
            },
            y1: {
              type: "linear" as const,
              display: true,
              position: "right" as const,
              min: 0,
            },
          },
        }}
        data={data.current}
      />
    </ChartCard>
  );
}

export default TicketsProgress;
