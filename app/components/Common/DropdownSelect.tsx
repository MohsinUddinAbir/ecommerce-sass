import React, { Dispatch, RefObject, SetStateAction, useEffect, useRef, useState } from "react";
import { FaChevronDown } from "react-icons/fa6";

type PageProps = {
  label?: string;
  name?: string;
  value: string | number | boolean | undefined;
  options: Array<string | number | boolean> | { [key: string]: string | number | boolean };
  optional?: string;
  readOnly?: boolean;
  setValue: Dispatch<SetStateAction<any>>;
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

function getKeyByValue(object: { [key: string]: any }, value: any) {
  return Object.keys(object).find((key) => object[key] === value);
}

const DropdownSelect = ({ label, name, value, optional, options, readOnly, setValue }: PageProps) => {
  const menuRef = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);
  const [listening, setListening] = useState(false);

  const handleClick = (value: any) => {
    setValue(value);
    setVisible(false);
  };

  useEffect(() => listenForOutsideClicks(listening, setListening, menuRef, setVisible), []);

  const getSelectedValue = () => {
    const val = Array.isArray(options) ? value : getKeyByValue(options, value);
    return val ? <div className="text-gray-200">{val}</div> : <div className="text-gray-400">{optional}</div>;
  };

  return (
    <div className="w-full">
      {label && <label className="block p-1">{label}</label>}
      {name && <input type="hidden" name={name} value={value?.toString()} />}
      <div ref={menuRef} className={"relative w-full"}>
        <div
          onClick={() => setVisible(readOnly ? false : !visible)}
          className="min-w-40 w-full h-11 relative flex items-center py-3 pl-2 pr-8 shadow cursor-pointer justify-between border border-gray-300 text-sm rounded-lg focus:ring-sky-500 focus:border-sky-500 bg-gray-900 border-gray-600 placeholder-gray-400 text-white focus:ring-sky-500 focus:border-sky-500"
        >
          {getSelectedValue()}
          <div className="absolute top-0 right-0 h-11 w-10 flex items-center justify-center">
            <div className="w-8 h-8 flex items-center justify-center border rounded-full border-gray-600 text-gray-300">
              <FaChevronDown size={12} className={"transform transition-all duration-300 " + (visible ? "rotate-180" : "rotate-0")} />
            </div>
          </div>
        </div>
        <div
          className={
            "absolute top-11 left-0 py-2 w-full text-white bg-gray-50 border border-gray-300 shadow-3xl text-gray-900 text-sm rounded-lg bg-gray-800 border-gray-600 z-10 " +
            (visible ? "block" : "hidden")
          }
        >
          {optional && (
            <div className="block cursor-pointer px-2 py-1 text-gray-400 hover:bg-gray-700" onClick={() => handleClick(undefined)}>
              {optional}
            </div>
          )}
          {Array.isArray(options)
            ? options.map((option, index) => (
                <div className="block cursor-pointer px-2 py-1 hover:bg-sky-500" onClick={() => handleClick(option)} key={index}>
                  {option}
                </div>
              ))
            : Object.entries(options).map(([key, option], index) => (
                <div className="block cursor-pointer px-2 py-1 hover:bg-sky-500" onClick={() => handleClick(option)} key={index}>
                  {key}
                </div>
              ))}
        </div>
      </div>
    </div>
  );
};

export default DropdownSelect;
