"use client";

import Link from "next/link";
import homeService from "@/app/services/HomeService";
import React, { useEffect, useRef, useState } from "react";
import { FiBox, FiCreditCard, FiUsers } from "react-icons/fi";
import { TAnalysis } from "@/types";

const useInterval = (callback: () => void, delay: number) => {
  const savedCallback = useRef<() => void>(null);

  useEffect(() => {
    savedCallback.current = callback;
  }, [callback]);

  useEffect(() => {
    function tick() {
      savedCallback.current && savedCallback.current();
    }
    let id = setInterval(tick, delay);
    return () => clearInterval(id);
  }, [delay]);
};

function Dashboard() {
  const [analysis, setAnalysis] = useState<TAnalysis | null>(null);

  const loadAnalysis = () => {
    // homeService
    //   .getAnalysis()
    //   .then((res) => {
    //     setAnalysis(res.data);
    //   })
    //   .catch((err) => {
    //     console.log(err);
    //   });
  };

  useEffect(loadAnalysis, []);

  useInterval(loadAnalysis, 30000);

  return (
    <div className="bg-white dark:bg-gray-800 rounded p-4">
      <h1 className="text-lg">Dashboard</h1>

      {analysis ? (
        <div className="mt-5">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
            <Link href={"/dashboard/users"} className="w-full h-40 py-4 px-5 bg-white rounded-lg shadow-xs dark:bg-gray-900 shadow-lg">
              <h3 className="text-lg">Total Users</h3>
              <div className="mt-4 flex items-center">
                <div className="mr-3">
                  <FiUsers size={36} />
                </div>
                <div className="text-4xl">{analysis.totalUsers}</div>
              </div>
              <div className="mt-4 text-lg">Online: {analysis.activeUsers}</div>
            </Link>
            <Link href={"/dashboard/matches"} className="w-full h-40 py-4 px-5 bg-white rounded-lg shadow-xs dark:bg-gray-900 shadow-lg">
              <h3 className="text-lg">Total Experiments</h3>
              <div className="mt-4 flex items-center">
                <div className="mr-3">
                  <FiBox size={36} />
                </div>
                <div className="text-4xl">{analysis.totalExperiments}</div>
              </div>
              <div className="mt-4 text-lg">Active: {analysis.runningExperiments}</div>
            </Link>
            <Link href={"/dashboard/transactions"} className="w-full h-40 py-4 px-5 bg-white rounded-lg shadow-xs dark:bg-gray-900 shadow-lg">
              <h3 className="text-lg">Total Lab Unlocked</h3>
              <div className="mt-4 flex items-center">
                <div className="mr-3">
                  <FiCreditCard size={36} />
                </div>
                <div className="text-4xl">{analysis.totalLabUnlocks}</div>
              </div>
              <div className="mt-4 text-lg">This Month: {analysis.labUnlocksThisMonths}</div>
            </Link>
            <Link href={"/dashboard/transactions"} className="w-full h-40 py-4 px-5 bg-white rounded-lg shadow-xs dark:bg-gray-900 shadow-lg">
              <h3 className="text-lg">Total Lab Updated</h3>
              <div className="mt-4 flex items-center">
                <div className="mr-3">
                  <FiCreditCard size={36} />
                </div>
                <div className="text-4xl">{analysis.totalLabUpdates}</div>
              </div>
              <div className="mt-4 text-lg">This Month: {analysis.labUpdatesThisMonths}</div>
            </Link>
          </div>
        </div>
      ) : (
        <div className="mt-5">
          <div>Laoding... </div>
        </div>
      )}

      {/* <div className="mt-5">{tickets && <TicketsProgress data={tickets} />}</div>

      <div className="mt-5">{creations && <CreateProgress data={creations} />}</div> */}
    </div>
  );
}

export default Dashboard;
