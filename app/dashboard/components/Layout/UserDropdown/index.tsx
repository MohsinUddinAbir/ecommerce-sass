import React, { Dispatch, RefObject, SetStateAction, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AiOutlineLogout, AiOutlineSetting } from "react-icons/ai";
import DisplayImage from "@/app/components/Common/DisplayImage";
import { useSession } from "@/app/components/Contexts/AppSessionProvider";
import { IUser } from "@/types/PrismaTypes";

type PageProps = {
  className?: string;
  user?: IUser;
};

function listenForOutsideClicks(
  listening: boolean,
  setListening: Dispatch<SetStateAction<boolean>>,
  menuRef: RefObject<HTMLDivElement | null>,
  setIsOpen: Dispatch<SetStateAction<boolean>>
) {
  if (!listening) {
    setListening(true);
    [`click`, `touchstart`].forEach((type) => {
      document.addEventListener(type, (evt) => {
        if (menuRef.current && !menuRef.current.contains(evt.target as Node)) {
          setIsOpen(false);
        }
      });
    });
  }
  return () => {
    [`click`, `touchstart`].forEach((type) => {
      document.removeEventListener(type, (evt) => {
        if (menuRef.current && !menuRef.current.contains(evt.target as Node)) {
          setIsOpen(false);
        }
      });
    });
  };
}

function UserDropdown({ className, user }: PageProps) {
  const { session, signOut } = useSession();
  const menuRef = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);
  const [listening, setListening] = useState(false);

  const handleLogout = () => {
    signOut();
  };

  useEffect(() => listenForOutsideClicks(listening, setListening, menuRef, setVisible), []);

  return (
    <div ref={menuRef} className={"relative"}>
      <div className={"relative flex items-center p-1 rounded-full shadow-inner shadow-sm shadow-white cursor-pointer"} onClick={() => setVisible(!visible)}>
        <DisplayImage className={"object-cover"} width={32} height={32} src={user?.avatar ? user.avatar : "/images/defaults/avatar.png"} alt="Avatar" />
      </div>
      {visible && (
        <div className={"absolute top-14 -right-4 w-60 ml-6 p-4 shadow-md rounded-lg bg-gray-700"}>
          <div className={"flex items-center p-1 rounded-full shadow-inner shadow-sm shadow-white cursor-pointer"} onClick={() => setVisible(!visible)}>
            <DisplayImage className={"object-cover"} width={32} height={32} src={user?.avatar ? user.avatar : "/images/defaults/avatar.png"} alt="Avatar" />
            <div className={"ml-3"}>{session?.user.name}</div>
          </div>
          <div className={""}>
            <Link className={"border-b border-gray-400 cursor-pointer flex items-center px-0 pt-4 pb-3"} href="/dashboard/settings">
              <div className={"w-6 mr-1"}>
                <AiOutlineSetting size={20} />
              </div>
              <div className={"mr-auto"}>Settings</div>
            </Link>
            <div className={"cursor-pointer flex items-center px-0 pt-4 pb-3"} onClick={handleLogout}>
              <div className={"w-6 mr-1"}>
                <AiOutlineLogout size={20} />
              </div>
              <div className={"mr-auto"}>Logout</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default UserDropdown;
