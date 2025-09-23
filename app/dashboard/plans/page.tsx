"use client";

import React, { ChangeEvent, FormEvent, useEffect, useState } from "react";
import moment from "moment";
import toast from "react-hot-toast";
import { IPaginate } from "@/types";
import Select, { ActionMeta, OnChangeValue } from "react-select";
import Modal from "@/app/components/Common/Modal";
import TextInput from "@/app/components/Common/TextInput";
import Dropdown from "@/app/components/Common/DropdownSelect";
import { getErrorResponseMessage } from "@/app/utils/helpers";
import { FiCheck, FiEdit, FiEye, FiPlus, FiSearch, FiTrash, FiX } from "react-icons/fi";
import DisplayImage from "@/app/components/Common/DisplayImage";
import eventsService from "@/app/services/EventsService";
import { ISpecialEvent } from "@/types/PrismaTypes";
import TextArea from "@/app/components/Common/TextArea";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import Link from "next/link";

type CreateFields = {
  title: string;
  desc: string | null;
  startDate: Date | null;
  endDate: Date | null;
  minLabLevel: number;
  allowedLabs: readonly { value: string; label: string }[];
  rewardCount: number;
  rewardMaterial: string;
};

type UpdateFields = {
  title: string;
  desc: string;
  startDate: Date;
  endDate: Date;
  minLabLevel: number;
  allowedLabs: readonly { value: string; label: string }[];
  rewardCount: number;
  rewardMaterial: string;
};

const options = [
  { value: "1", label: "Sanctum of Echoes" },
  { value: "2", label: "Astral Foundry" },
  { value: "3", label: "Obsidian Crucible" },
  { value: "4", label: "Runic Engine" },
  { value: "5", label: "Deepspire" },
  { value: "6", label: "The Laughing Forge" },
  { value: "7", label: "Circle of Kin" },
  { value: "8", label: "Verdant Core" },
  { value: "9", label: "Soulbloom Reactor" },
  { value: "10", label: "Nexus Altar" },
];

function EventsPage() {
  const [refresh, setRefresh] = useState(false);
  const [keywords, setKeywords] = useState("");
  const [events, setEvents] = useState<IPaginate<ISpecialEvent>>({ items: [], total: 1 });
  const [adding, setAdding] = useState(false);
  const [editing, setEditing] = useState<ISpecialEvent | null>(null);
  const [deleting, setDeleting] = useState<ISpecialEvent | null>(null);
  const [createFields, setCreateFields] = useState<CreateFields>({
    title: "",
    desc: "",
    startDate: new Date(),
    endDate: new Date(),
    minLabLevel: 1,
    allowedLabs: [],
    rewardCount: 1,
    rewardMaterial: "",
  });

  const [updateFields, setUpdateFields] = useState<UpdateFields>({
    title: "",
    desc: "",
    startDate: new Date(),
    endDate: new Date(),
    minLabLevel: 1,
    allowedLabs: [],
    rewardCount: 1,
    rewardMaterial: "",
  });

  const loadEvents = () => {
    eventsService
      .getEvents({ keywords })
      .then((res) => {
        setEvents(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  // const handleSetEditing = (event: ISpecialEvent) => {
  //   setUpdateFields({
  //     title: event.title,
  //     desc: event.desc,
  //     startDate: event.startDate,
  //     endDate: event.endDate,
  //     minLabLevel: event.minLabLevel,
  //     allowedLabs: event.allowedLabs,
  //     rewardCount: event.rewardCount,
  //     rewardMaterial: event.rewardMaterial,
  //   });
  //   setEditing(event);
  // };

  const createNewEvent = async (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault();

    if (!createFields.startDate || !createFields.endDate) {
      toast.error("Please select a valid Start Date and End Date!");
      return;
    }

    const data = {
      title: createFields.title,
      desc: createFields.desc,
      startDate: createFields.startDate.toISOString(),
      endDate: createFields.endDate.toISOString(),
      rewardCount: createFields.rewardCount.toString(),
      rewardMaterial: createFields.rewardMaterial,
      minLabLevel: createFields.minLabLevel.toString(),
      allowedLabs: createFields.allowedLabs.map((v) => v.value).join(","),
    };

    const formData = new FormData();
    for (let [key, value] of Object.entries(data)) {
      if (value) formData.append(key, value);
    }

    eventsService
      .createEvent(formData)
      .then((res) => {
        toast.success(res.data.message);
        loadEvents();
        setAdding(false);
        setCreateFields({
          title: "",
          desc: "",
          startDate: new Date(),
          endDate: new Date(),
          minLabLevel: 1,
          allowedLabs: [],
          rewardCount: 1,
          rewardMaterial: "",
        });
      })
      .catch((err) => {
        const message = getErrorResponseMessage(err);
        toast.error(message);
      });
  };

  const updateEvent = async (id: string) => {
    //   if (updateFields.image) {
    //     if (updateFields.image.size > 1024 * 1024) {
    //       toast.error("Sticker image maximum size 1MB!");
    //       return;
    //     }
    //     if (updateFields.image.type !== "image/png") {
    //       toast.error("Sticker image mustbe in .png format!");
    //       return;
    //     }
    //     const dimension = await getImageDimensions(updateFields.image);
    //     if (dimension.width !== 1024 && dimension.height !== 1024) {
    //       toast.error("Invalid sticker image dimension!");
    //       return;
    //     }
    //   }
    //   const formData = new FormData();
    //   formData.append("lp", updateFields.lp.toString());
    //   formData.append("ap", updateFields.ap.toString());
    //   formData.append("apx", updateFields.apx.toString());
    //   if (updateFields.image) formData.append("image", updateFields.image);
    //   eventService
    //     .updateEvent(id, formData)
    //     .then((res) => {
    //       toast.success(res.data.message);
    //       setUpdateFields({ lp: 0, ap: 0, apx: 0, image: null });
    //       loadEvents();
    //       setEditing(null);
    //     })
    //     .catch((err) => {
    //       const message = getErrorResponseMessage(err);
    //       toast.error(message);
    //     });
    // };
    // const deleteEvent = (id: string) => {
    //   eventService
    //     .deleteEvent(id)
    //     .then((res) => {
    //       toast.success(res.data.message);
    //       loadEvents();
    //       setDeleting(null);
    //     })
    //     .catch((err) => {
    //       const message = getErrorResponseMessage(err);
    //       toast.error(message);
    //     });
  };

  const deleteEvent = async (id: string) => {
    eventsService
      .deleteEvent(id)
      .then((res) => {
        toast.success(res.data.message);
        loadEvents();
        setDeleting(null);
      })
      .catch((err) => {
        const message = getErrorResponseMessage(err);
        toast.error(message);
      });
  };

  const onSelectChanged = (newValue: OnChangeValue<{ value: string; label: string }, true>) => {
    setCreateFields((fields) => ({ ...fields, allowedLabs: newValue }));
  };

  const onImageChanged = (ev: ChangeEvent<HTMLInputElement>) => {
    setCreateFields((fields) => ({ ...fields, image: null }));
    const file = ev.target.files?.[0];
    if (file) {
      if (file.size > 1024 * 1024) {
        toast.error("Max allowed file size 1 mb.");
        return;
      }
      setCreateFields((fields) => ({ ...fields, image: file }));
    }
  };

  useEffect(() => {
    loadEvents();
  }, [keywords, refresh]);

  return (
    <div className="bg-white dark:bg-gray-800 rounded p-4">
      <h1 className="text-lg">Events</h1>
      <div className="mt-2 flex justify-between">
        <div>
          <button onClick={() => setAdding(true)} className="px-3 py-2 rounded-lg bg-blue-500 text-gray-100 flex items-center gap-2">
            <FiPlus size={20} /> Add New Event
          </button>{" "}
        </div>
        <div className="flex">
          <div className="relative">
            <TextInput inputClass="!pr-12" placeholder="Enter keywords" defaultValue={keywords} onChange={(e) => setKeywords(e.target.value)} />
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
                <th scope="row" className="px-2 py-1 font-medium  whitespace-nowrap text-center">
                  #
                </th>
                <th className="px-2 py-1 text-center">Image</th>
                <th className="px-2 py-1 text-center">Title</th>
                <th className="px-2 py-1 text-center">Start Date</th>
                <th className="px-2 py-1 text-center">End Date</th>
                <th className="px-2 py-1 text-center">Reward Token</th>
                <th className="px-2 py-1 text-center">Reward Count</th>
                <th className="px-2 py-1 text-center">Action</th>
              </tr>
            </thead>
            <tbody>
              {events.items.map((event, index) => (
                <tr className="even:bg-white even:dark:bg-gray-900 odd:bg-gray-50 odd:dark:bg-gray-800 border-b dark:border-gray-700" key={index}>
                  <td className="px-2 py-1 text-center">{index + 1}</td>
                  <td className="px-2 py-1 text-center">
                    <div className="flex justify-center">
                      <div className="relative w-16 h-16">{event.cover && <DisplayImage src={event.cover} fill alt="Cover" />}</div>
                    </div>
                  </td>
                  <td className="px-2 py-1 text-center">{event.title}</td>
                  <td className="px-2 py-1 text-center">{moment(event.startDate).format("lll")}</td>
                  <td className="px-2 py-1 text-center">{moment(event.endDate).format("lll")}</td>
                  <td className="px-2 py-1 text-center">{event.rewardMaterial}</td>
                  <td className="px-2 py-1 text-center">{event.rewardCount}</td>
                  <td className="px-2 py-1 text-center">
                    <div className="flex items-center justify-center gap-3">
                      {/* <button onClick={() => handleSetEditing(event)} className="inline-block px-3 py-1 rounded-sm bg-blue-500 text-white">
                        <FiEdit />
                      </button> */}
                      <button onClick={() => setDeleting(event)} className="inline-block px-3 py-1 rounded-sm bg-red-500 text-white hover:bg-red-600">
                        <FiTrash />
                      </button>
                      {/* <Link href={`/dashboard/events/${event.id}`} className="inline-block px-3 py-1 rounded-sm bg-green-500 text-white hover:bg-green-600">
                        <FiEye />
                      </Link> */}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal visible={adding} setVisible={setAdding} bodyClass="w-lg">
        <div>
          <h3 className="text-2xl">Add New Event</h3>
          <form onSubmit={createNewEvent}>
            <div className="mt-3">
              <TextInput
                label="Title"
                className="mt-2"
                value={createFields.title}
                onChange={(ev) => setCreateFields((fields) => ({ ...fields, title: ev.target.value }))}
                placeholder="Enter event title..."
              />
            </div>
            <div className="mt-3">
              <TextArea
                label="Description"
                className="mt-2"
                value={createFields.desc || ""}
                onChange={(ev) => setCreateFields((fields) => ({ ...fields, desc: ev.target.value }))}
                placeholder="Enter event desc..."
              />
            </div>
            <div className="mt-3">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-2 md:grid- z-10">
                <div>
                  <label className="pl-1">Start Date</label>
                  <DatePicker
                    wrapperClassName="w-full"
                    className="border text-sm rounded-lg block w-full px-4 py-3 bg-gray-900 border-gray-600 placeholder-gray-400 text-white focus:ring-sky-500 focus:border-sky-500 focus:outline-none"
                    selected={createFields.startDate}
                    onChange={(date) => setCreateFields((fields) => ({ ...fields, startDate: date }))}
                    selectsStart
                    minDate={new Date()}
                    endDate={createFields.endDate}
                    startDate={createFields.startDate}
                  />
                </div>
                <div>
                  <label className="pl-1">End Date</label>
                  <DatePicker
                    wrapperClassName="w-full"
                    className="border text-sm rounded-lg block w-full px-4 py-3 bg-gray-900 border-gray-600 placeholder-gray-400 text-white focus:ring-sky-500 focus:border-sky-500 focus:outline-none"
                    selected={createFields.endDate}
                    onChange={(date) => setCreateFields((fields) => ({ ...fields, endDate: date }))}
                    selectsEnd
                    minDate={createFields.startDate || undefined}
                    endDate={createFields.endDate}
                    startDate={createFields.startDate}
                  />
                </div>
              </div>
            </div>
            <div className="mt-3">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-2 z-10">
                <Dropdown
                  label="Reward Material"
                  optional="Select..."
                  value={createFields.rewardMaterial}
                  setValue={(value) => setCreateFields((fields) => ({ ...fields, rewardMaterial: value }))}
                  options={["Energy", "Catalyst"]}
                />
                <TextInput
                  label="Reward Count"
                  type="number"
                  value={createFields.rewardCount}
                  onChange={(ev) => setCreateFields((fields) => ({ ...fields, rewardCount: parseInt(ev.target.value) }))}
                />
              </div>
            </div>
            <div className="mt-3">
              <TextInput
                label="Min Lab Level"
                type="number"
                min={1}
                max={100}
                value={createFields.minLabLevel}
                onChange={(ev) => setCreateFields((fields) => ({ ...fields, minLabLevel: parseInt(ev.target.value) }))}
              />
            </div>
            <div className="mt-3">
              <label className="pl-1 block">Allowed Labs (Empty will set all)</label>
              <Select
                options={options}
                value={createFields.allowedLabs}
                onChange={onSelectChanged}
                isMulti
                placeholder="Select..."
                classNames={{
                  control: () =>
                    "!py-1 !border !rounded-lg !bg-gray-900 !border-gray-600 placeholder-gray-400 !hover:bg-gray-800 !text-white focus:ring-sky-500 focus:border-sky-500 focus:outline-none",
                  multiValue: () => "!bg-cyan-700",
                  multiValueLabel: () => " !text-white",
                  multiValueRemove: () => "cursor-pointer",
                  menu: () => "!bg-gray-900",
                  option: () => "!bg-gray-900 hover:!bg-gray-800",
                }}
              />
            </div>
            <div className="mt-3">
              <TextInput label="Event Image" type="file" accept="image/*" onChange={onImageChanged} />
              <small className="block text-xs mt-1 text-gray-300">The event image maximum size is 1 MB.</small>
            </div>
            <div className="mt-5 flex justify-center gap-1">
              <button type="button" onClick={() => setAdding(false)} className="px-3 py-1 rounded bg-gray-500 text-white mr-2 flex items-center gap-2">
                <FiX /> Cancel
              </button>
              <button type="submit" className="px-3 py-1 rounded bg-green-500 text-white flex items-center gap-2">
                <FiCheck />
                Confirm
              </button>
            </div>
          </form>
        </div>
      </Modal>

      {/* {editing && (
        <Modal visible={editing !== null} setVisible={() => setEditing(null)} bodyClass="w-lg">
          <div>
            <h3 className="text-2xl">Update ISpecialEvent</h3>
            <p className="mt-2 text-sm text-gray-300">
              ISpecialEvent: {editing.name} - {editing.type} - {editing.rarity}
            </p>
            <div className="mt-5">
              <TextInput
                label="LP"
                type="number"
                className="mt-2"
                onChange={(ev) => setUpdateFields((fields) => ({ ...fields, lp: isNaN(parseFloat(ev.target.value)) ? 0 : parseFloat(ev.target.value) }))}
                value={updateFields.lp}
                placeholder="Enter life points"
              />
            </div>
            <div className="mt-3">
              <TextInput
                label="AP"
                type="number"
                className="mt-2"
                value={updateFields.ap}
                onChange={(ev) => setUpdateFields((fields) => ({ ...fields, ap: isNaN(parseFloat(ev.target.value)) ? 0 : parseFloat(ev.target.value) }))}
                placeholder="Enter attack points min"
              />
            </div>
            <div className="mt-3">
              <TextInput
                label="APX"
                type="number"
                className="mt-2"
                value={updateFields.apx}
                onChange={(ev) => setUpdateFields((fields) => ({ ...fields, apx: isNaN(parseFloat(ev.target.value)) ? 0 : parseFloat(ev.target.value) }))}
                placeholder="Enter attack points max"
              />
            </div>
            <div className="mt-3">
              <TextInput
                label="Sticker Image"
                type="file"
                accept=".png"
                onChange={(ev) => setUpdateFields((fields) => ({ ...fields, image: ev.target.files && ev.target.files.length ? ev.target.files[0] : null }))}
              />
              <small className="block text-xs mt-1 text-gray-300">The sticker image must be in .png format, 1024 x 1024 px dimension, and a maximum of 1 MB.</small>
            </div>
            <div className="mt-5 flex justify-center gap-1">
              <button onClick={() => setEditing(null)} className="px-3 py-1 rounded bg-gray-500 text-white mr-2 flex items-center gap-2">
                <FiX /> Cancel
              </button>
              <button onClick={() => updateEvent(editing.id)} className="px-3 py-1 rounded bg-green-500 text-white flex items-center gap-2">
                <FiCheck />
                Confirm
              </button>
            </div>
          </div>
        </Modal>
      )}
      */}

      {deleting && (
        <Modal visible={deleting !== null} setVisible={() => setDeleting(null)} bodyClass="w-md">
          <div>
            <h3 className="text-2xl text-center">Are you sure?</h3>

            <p className="mt-5 text-center text-base">
              Do you want to delete this record? <br />
              All data related to this record will be removed. This process cannot be undone.
            </p>

            <div className="mt-5 flex justify-center gap-1">
              <button onClick={() => setDeleting(null)} className="px-3 py-1 rounded bg-gray-500 text-white mr-2 flex items-center gap-2">
                <FiX /> Cancel
              </button>
              <button onClick={() => deleteEvent(deleting.id)} className="px-3 py-1 rounded bg-red-500 text-white flex items-center gap-2">
                <FiTrash />
                Confirm
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}

export default EventsPage;
