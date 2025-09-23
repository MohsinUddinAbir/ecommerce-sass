"use client";

import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { getErrorResponseMessage } from "@/app/utils/helpers";
import { useRouter } from "next/navigation";
import { useParams } from "next/navigation";
import { FiCheck, FiEdit, FiSlash, FiTrash, FiX } from "react-icons/fi";
import userService from "@/app/services/UserService";
import DisplayImage from "@/app/components/Common/DisplayImage";
import Modal from "@/app/components/Common/Modal";
import Dropdown from "@/app/components/Common/DropdownSelect";
import TextInput from "@/app/components/Common/TextInput";
import { useSession } from "@/app/components/Contexts/AppSessionProvider";
import { IUser } from "@/types/PrismaTypes";
import { UserRoles } from "~/prisma/generated";

function UserPage() {
  const { push: navigate } = useRouter();
  const params = useParams();
  const { session } = useSession();
  const [editing, setEditing] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [blocking, setBlocking] = useState(false);
  const [editingRole, setEditingRole] = useState(false);
  const [user, setUser] = useState<IUser | null>(null);

  const [name, setName] = useState("");
  const [role, setRole] = useState<UserRoles>("USER");

  const [dname, setDName] = useState("");

  const loadUser = () => {
    if (params && typeof params.id === "string") {
      userService
        .getUser(params.id)
        .then((res) => {
          const user = res.data;
          setUser(user);
          setName(user.name);
        })
        .catch((err) => {
          console.log(err);
        });
    }
  };

  const updateUser = () => {
    if (!user) return;
    if (!name.length) {
      toast.error("User's name is required!");
      return;
    }
    if (name.length > 20) {
      toast.error("Maximum Name length 20 characters!");
      return;
    }
    userService
      .updateUser(user.id, { name: name })
      .then((res) => {
        const { message } = res.data;
        loadUser();
        setEditing(false);
        toast.success(message);
      })
      .catch((err) => {
        console.log(err);
        const message = getErrorResponseMessage(err);
        toast.error(message);
      });
  };

  const updateUserRole = () => {
    if (!user) return;
    userService
      .updateUserRole(user.id, { role: role })
      .then((res) => {
        const { message } = res.data;
        loadUser();
        setEditingRole(false);
        toast.success(message);
      })
      .catch((err) => {
        console.log(err);
        const message = getErrorResponseMessage(err);
        toast.error(message);
      });
  };

  const blockUser = () => {
    if (!user) return;
    userService
      .blockUser(user.id)
      .then((res) => {
        const { message } = res.data;
        toast.success(message);
        loadUser();
        setBlocking(false);
      })
      .catch((err) => {
        console.log(err);
        const message = getErrorResponseMessage(err);
        toast.error(message);
      });
  };

  const unblockUser = () => {
    if (!user) return;
    userService
      .unblockUser(user.id)
      .then((res) => {
        const { message } = res.data;
        toast.success(message);
        loadUser();
      })
      .catch((err) => {
        console.log(err);
        const message = getErrorResponseMessage(err);
        toast.error(message);
      });
  };

  const deleteUser = () => {
    if (!user) return;
    if (dname !== user.name) {
      toast.error("User's name not match!");
      return;
    }
    userService
      .deleteUser(user.id)
      .then((res) => {
        const { message } = res.data;
        toast.success(message);
        navigate("/dashboard/users");
      })
      .catch((err) => {
        console.log(err);
        const message = getErrorResponseMessage(err);
        toast.error(message);
      });
  };

  useEffect(() => {
    loadUser();
  }, []);

  return (
    <div className="bg-white dark:bg-gray-800 rounded p-4">
      {user ? (
        <>
          <div className="flex justify-between">
            <h1 className="text-lg">User Details</h1>
            <div className="flex">
              <button onClick={() => setEditing(true)} className="px-3 py-1 rounded bg-blue-500 text-white mr-2 flex items-center gap-2">
                <FiEdit /> Edit User
              </button>
              {user.status == "BLOCKED" ? (
                <button onClick={() => unblockUser()} className="px-3 py-1 rounded bg-orange-500 text-white mr-2 flex items-center gap-2">
                  <FiSlash /> Unblock User
                </button>
              ) : (
                <button onClick={() => setBlocking(true)} className="px-3 py-1 rounded bg-orange-500 text-white mr-2 flex items-center gap-2">
                  <FiSlash /> Block User
                </button>
              )}
              {session?.user.role === "SUPERADMIN" ? (
                <>
                  <button onClick={() => setEditingRole(true)} className="px-3 py-1 rounded bg-yellow-600 text-white mr-2 flex items-center gap-2">
                    <FiEdit /> Edit Role
                  </button>
                  <button onClick={() => setDeleting(true)} className="px-3 py-1 rounded bg-red-500 text-white flex items-center gap-2">
                    <FiTrash /> Delete User
                  </button>
                </>
              ) : null}
            </div>
          </div>

          <div className="mt-5 w-full">
            <div className="container">
              <div className="relative px-20 py-16 mb-16 flex justify-between rounded-lg border border-gray-500 shadow-md">
                <div className="w-full mb-0 relative">
                  <div className="">
                    <div className="mb-6 w-40 h-40 relative">
                      <DisplayImage className={"object-cover"} src={user.avatar ? user.avatar : "/images/defaults/avatar.png"} alt="Avatar" fill />
                    </div>
                    <div className="mb-2">ID: {user.id}</div>
                    <div className="mb-2">Username: {user.name}</div>
                    <div className="mb-2">Wallet: {user.wallet}</div>
                    <div className="mb-2">Role: {user.role}</div>
                    <div className="mb-2">Status: {user.status == "BLOCKED" ? <span className="text-red-500">Blocked</span> : <span className="text-green-500">Active</span>}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* <div className="container">
                  <div className="nav mb-3 w-full py-2 overflow-y-auto">
                    <div className="flex gap-2">
                      {tabs.map((item, index) => (
                        <button
                          className={cn("bg-transparent text-gray-400 font-semibold rounded-full px-4 py-2", {
                            ["bg-white text-gray-900"]: index === activeIndex,
                          })}
                          onClick={() => handleTabChange(index)}
                          key={index}
                        >
                          {item}
                        </button>
                      ))}
                    </div>
                  </div>
                </div> */}
          </div>

          <Modal visible={editingRole} disabled={true} setVisible={setEditingRole}>
            <div className="w-md">
              <h3 className="text-2xl">Update User Role</h3>

              <div className="mt-6">
                <div className="mt-4">
                  <Dropdown label="User's role" value={role} options={["USER", "ADMIN"]} setValue={setRole} />
                </div>
              </div>
              <div className="mt-5 flex justify-center gap-1">
                <button onClick={() => setEditingRole(false)} className="px-3 py-1 rounded bg-gray-500 text-white mr-2 flex items-center gap-2">
                  <FiX /> Cancel
                </button>
                <button onClick={() => updateUserRole()} className="px-3 py-1 rounded bg-green-500 text-white flex items-center gap-2">
                  <FiCheck />
                  Confirm
                </button>
              </div>
            </div>
          </Modal>

          <Modal visible={editing} setVisible={setEditing}>
            <div className="w-md">
              <h3 className="text-2xl">Update User</h3>

              <div className="mt-6">
                <div>
                  <TextInput label="User's name" className="mt-2" defaultValue={name} onChange={(ev) => setName(ev.target.value)} placeholder="Enter user's name" />
                </div>
              </div>
              <div className="mt-5 flex justify-center gap-1">
                <button onClick={() => setEditing(false)} className="px-3 py-1 rounded bg-gray-500 text-white mr-2 flex items-center gap-2">
                  <FiX /> Cancel
                </button>
                <button onClick={() => updateUser()} className="px-3 py-1 rounded bg-green-500 text-white flex items-center gap-2">
                  <FiCheck />
                  Confirm
                </button>
              </div>
            </div>
          </Modal>

          <Modal visible={blocking} setVisible={setBlocking}>
            <div className="w-md">
              <h3 className="text-2xl text-center">Are you sure?</h3>

              <p className="mt-5 text-center text-base">
                Do you want to block this user? <br />
              </p>

              <div className="mt-5 flex justify-center gap-1">
                <button onClick={() => setBlocking(false)} className="px-3 py-1 rounded bg-gray-500 text-white mr-2 flex items-center gap-2">
                  <FiX /> Cancel
                </button>
                <button onClick={() => blockUser()} className="px-3 py-1 rounded bg-red-500 text-white flex items-center gap-2">
                  <FiTrash />
                  Confirm
                </button>
              </div>
            </div>
          </Modal>

          <Modal visible={deleting} setVisible={setDeleting}>
            <div className="w-md">
              <h3 className="text-2xl text-center">Are you sure?</h3>

              <p className="mt-5 text-center text-base">
                Do you want to delete this user? <br />
                All data related to this user will be removed. This process cannot be undone.
              </p>

              <div className="mt-5 text-center">
                <label className="text-base">
                  To confirm enter user&apos;s name below <strong>{user.name}</strong>
                </label>
                <TextInput onChange={(ev) => setDName(ev.target.value)} className="mt-2" placeholder="Enter user's name" />
              </div>

              <div className="mt-5 flex justify-center gap-1">
                <button onClick={() => setDeleting(false)} className="px-3 py-1 rounded bg-gray-500 text-white mr-2 flex items-center gap-2">
                  <FiX /> Cancel
                </button>
                <button onClick={() => deleteUser()} className="px-3 py-1 rounded bg-red-500 text-white flex items-center gap-2">
                  <FiTrash />
                  Confirm
                </button>
              </div>
            </div>
          </Modal>
        </>
      ) : (
        <div className="text-center">Loading</div>
      )}
    </div>
  );
}

export default UserPage;
