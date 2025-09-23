"use client";

import React, { useEffect, useState } from "react";
import userService from "@/app/services/UserService";
import { IUser } from "@/types/PrismaTypes";
import { UserRole } from "@/app/generated/prisma";
import { IPaginate } from "@/types";

function UsersPage() {
  const [refresh, setRefresh] = useState(false);
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(20);
  const [keywords, setKeywords] = useState("");
  const [roleName, setRoleName] = useState<UserRole | "ALL">("ALL");
  const [{ items: users, total: totalUsers }, setUsersData] = useState<IPaginate<IUser>>({
    items: [],
    total: 1,
  });

  useEffect(() => {
    if (page > totalUsers) {
      setPage(totalUsers > 0 ? totalUsers : 1);
    }
  }, [page, totalUsers]);

  useEffect(() => {
    let role_name = "";
    if (roleName && roleName !== "ALL") {
      role_name = roleName;
    }
    userService
      .getUsers({ page, per_page: perPage, keywords, role_name })
      .then((res) => {
        setUsersData(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, [page, perPage, keywords, roleName, refresh]);

  return (
    <div className="bg-white dark:bg-gray-800 rounded p-4">
      <div className="flex justify-between">
        <h1 className="text-lg">Subscription Plans</h1>
        <div className="flex"></div>
      </div>

      <div className="mt-5 w-full"></div>
    </div>
  );
}

export default UsersPage;
