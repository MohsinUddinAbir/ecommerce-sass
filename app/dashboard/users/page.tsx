"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { IPaginate } from "@/types";
import userService from "@/app/services/UserService";
import Dropdown from "@/app/components/Common/DropdownSelect";
import TextInput from "@/app/components/Common/TextInput";
import { FiEye, FiSearch } from "react-icons/fi";
import DisplayImage from "@/app/components/Common/DisplayImage";
import Pagination from "@/app/components/Common/Pagination";
import { UserRoles } from "~/prisma/generated";
import { IUser } from "@/types/PrismaTypes";
import { truncateString } from "@/app/utils/helpers";

const roleOptions = ["ALL"].concat(Object.values(UserRoles));

function UsersPage() {
  const [refresh, setRefresh] = useState(false);
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(20);
  const [keywords, setKeywords] = useState("");
  const [roleName, setRoleName] = useState<UserRoles | "ALL">("ALL");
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

  const totalPages = () => {
    return Math.ceil(totalUsers / perPage);
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded p-4">
      <div className="flex justify-between">
        <h1 className="text-lg">Users</h1>
        <div className="flex">
          <div className="mr-3">
            <Dropdown value={roleName} options={roleOptions} setValue={setRoleName} />
          </div>
          <div className="relative">
            <TextInput inputClass="!pr-12" placeholder="Enter user name or wallet" defaultValue={keywords} onChange={(e) => setKeywords(e.target.value)} />
            <button
              onClick={() => setRefresh(!refresh)}
              className="absolute top-0 right-0 px-3 py-2 h-full rounded-lg bg-transparent text-gray-800 dark:text-gray-500 flex items-center gap-2"
            >
              <FiSearch size={20} />
            </button>
          </div>
        </div>
      </div>

      <div className="mt-5 w-full">
        <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
          <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
            <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
              <tr className="bg-white dark:bg-gray-900 border-b dark:border-gray-700">
                <th scope="row" className="px-1 py-4 font-medium whitespace-nowrap max-w-20 text-center">
                  #
                </th>
                <th className="px-2 py-3 text-center">Avatar</th>
                <th className="px-2 py-3">Name</th>
                <th className="px-2 py-3">Wallet</th>
                <th className="px-2 py-3">Role</th>
                <th className="px-2 py-3">Status</th>
                <th className="px-1 py-3 max-w-20 text-center">Action</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user, index) => (
                <tr className="even:bg-white even:dark:bg-gray-900 odd:bg-gray-50 odd:dark:bg-gray-800 border-b dark:border-gray-700" key={index}>
                  <td className="px-1 py-4 max-w-20 text-center">{index + 1}</td>
                  <td className="px-2 py-2 align-middle">
                    <div className="flex items-center justify-center">
                      <DisplayImage className="rounded-full overflow-hidden" src={user.avatar ? user.avatar : "/images/defaults/avatar.png"} alt="" width={40} height={40} />
                    </div>
                  </td>
                  <td className="px-2 py-4">{user.name}</td>
                  <td className="px-2 py-4">{truncateString(user.wallet, 30, "middle")}</td>
                  <td className="px-2 py-4">{user.role}</td>
                  <td className="px-2 py-4">{user.status == "BLOCKED" ? <span className="text-red-500">Blocked</span> : <span className="text-green-500">Active</span>}</td>
                  <td className="px-1 py-4 max-w-20 text-center">
                    <Link className="inline-block px-3 py-1 rounded-sm bg-green-500 text-white" href={`/dashboard/users/${user.wallet}`}>
                      <FiEye />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {totalPages() > 1 && <Pagination totalPages={totalPages()} currentPage={page} onPageChange={setPage} />}
      </div>

      {/* {isLoading && <div className="mt-5 text-center">Loading</div>}

      {hasError && <div className="mt-5 text-center">Error loading data</div>} */}
    </div>
  );
}

export default UsersPage;
