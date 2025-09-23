"use client";

import React, { useEffect, useState } from "react";
import Modal from "@/app/components/Common/Modal";
import toast from "react-hot-toast";
import siteService from "@/app/services/SiteService";
import TextInput from "@/app/components/Common/TextInput";
import { ISiteSetting } from "@/types/PrismaTypes";
import { FiCheck, FiEdit, FiX } from "react-icons/fi";
import { getErrorResponseMessage } from "@/app/utils/helpers";

function SettingsPage({}) {
  const [settings, setSettings] = useState<ISiteSetting | null>(null);

  const [editingWallets, setEditingWallets] = useState(false);
  const [editingWalletPks, setEditingWalletPks] = useState(false);

  const [feeWallet, setFeeWallet] = useState("");
  const [ownerWallet, setOwnerWallet] = useState("");

  const [vaultWalletPK, setVaultWalletPK] = useState("");
  const [rewardWalletPK, setRewardWalletPK] = useState("");
  const [raffleWalletPK, setRaffleWalletPK] = useState("");

  const loadSettings = () => {
    siteService
      .getSiteSettings()
      .then((res) => {
        const settings = res.data;
        setSettings(settings);
        setFeeWallet(settings.ownerWallet || "");
        setOwnerWallet(settings.ownerWallet || "");
      })
      .catch((err) => {
        console.log(err);
      });
  };

  const updateWallets = () => {
    siteService
      .updateSiteSettings({ feeWallet, ownerWallet })
      .then((res) => {
        const { message } = res.data;
        loadSettings();
        setFeeWallet("");
        setOwnerWallet("");
        setEditingWallets(false);
        toast.success(message);
      })
      .catch((err) => {
        console.log(err);
        const message = getErrorResponseMessage(err);
        toast.error(message);
      });
  };

  const updateWalletPks = () => {
    siteService
      .updateSiteSettings({ vaultWalletPK, raffleWalletPK, rewardWalletPK })
      .then((res) => {
        loadSettings();
        setVaultWalletPK("");
        setRewardWalletPK("");
        setRaffleWalletPK("");
        setEditingWalletPks(false);
        const { message } = res.data;
        toast.success(message);
      })
      .catch((err) => {
        console.log(err);
        const message = getErrorResponseMessage(err);
        toast.error(message);
      });
  };

  useEffect(() => {
    loadSettings();
  }, []);

  return (
    <div className="bg-white dark:bg-gray-800 rounded p-4">
      <div className="flex justify-between">
        <h1 className="text-lg">Settings</h1>
      </div>

      {settings && (
        <div className="mt-6">
          {/* <div className="p-3 border border-solid border-gray-500 rounded-lg ">
            <div className="mb-3 flex items-center justify-between border-b border-solid border-gray-400">
              <div className="font-semibold pb-1 text-base">Wallets:</div>
              <div className="mb-1">
                <button onClick={() => setEditingWallets(true)} className="px-3 py-1 rounded bg-yellow-500 text-white mr-2 flex items-center gap-2">
                  <FiEdit /> Update
                </button>
              </div>
            </div>

            <div className="mb-2">Fee Wallet: {settings.feeWallet} </div>
            <div className="mb-0">Owner Wallet: {settings.ownerWallet}</div>
          </div> */}

          <div className="mt-4 p-3 border border-solid border-gray-500 rounded-lg ">
            <div className="mb-3 flex items-center justify-between border-b border-solid border-gray-400">
              <div className="font-semibold pb-1 text-base">Wallet Keys:</div>
              <div className="mb-1">
                <button onClick={() => setEditingWalletPks(true)} className="px-3 py-1 rounded bg-yellow-500 text-white mr-2 flex items-center gap-2">
                  <FiEdit /> Update
                </button>
              </div>
            </div>

            <div className="mb-2">Vault PK: {settings.vaultWalletPK} </div>
            <div className="mb-0">Reward PK: {settings.rewardWalletPK} </div>
            {/* <div className="mb-2">Raffle PK: {settings.raffleWalletPK}</div> */}
          </div>
        </div>
      )}

      <Modal visible={editingWallets} disabled={true} setVisible={setEditingWallets}>
        <div className="w-lg">
          <h3 className="text-2xl">Update Settings</h3>

          <div className="mt-6">
            <div>
              <TextInput label="Fee Wallet" className="mt-2" value={feeWallet} onChange={(ev) => setFeeWallet(ev.target.value)} placeholder="Enter here..." />
            </div>
            <div className="mt-5">
              <TextInput label="Owner Wallet" className="mt-2" defaultValue={ownerWallet} onChange={(ev) => setOwnerWallet(ev.target.value)} placeholder="Enter here..." />
            </div>
          </div>
          <div className="mt-5 flex justify-center gap-1">
            <button onClick={() => setEditingWallets(false)} className="px-3 py-1 rounded bg-gray-500 text-white mr-2 flex items-center gap-2">
              <FiX /> Cancel
            </button>
            <button onClick={() => updateWallets()} className="px-3 py-1 rounded bg-green-500 text-white flex items-center gap-2">
              <FiCheck />
              Confirm
            </button>
          </div>
        </div>
      </Modal>

      <Modal visible={editingWalletPks} disabled={true} setVisible={setEditingWalletPks}>
        <div className="w-lg">
          <h3 className="text-2xl">Update Settings</h3>

          <div className="mt-6">
            <div>
              <TextInput label="Vault Wallet PK" className="mt-2" value={vaultWalletPK} onChange={(ev) => setVaultWalletPK(ev.target.value)} placeholder="Enter here..." />
            </div>
            <div className="mt-5">
              <TextInput label="Reward Wallet PK" className="mt-2" value={rewardWalletPK} onChange={(ev) => setRewardWalletPK(ev.target.value)} placeholder="Enter here..." />
            </div>
            {/* <div className="mt-5">
              <TextInput label="Raffle Wallet PK" className="mt-2" value={raffleWalletPK} onChange={(ev) => setRaffleWalletPK(ev.target.value)} placeholder="Enter here..." />
            </div>  */}
          </div>
          <div className="mt-5 flex justify-center gap-1">
            <button onClick={() => setEditingWalletPks(false)} className="px-3 py-1 rounded bg-gray-500 text-white mr-2 flex items-center gap-2">
              <FiX /> Cancel
            </button>
            <button onClick={() => updateWalletPks()} className="px-3 py-1 rounded bg-green-500 text-white flex items-center gap-2">
              <FiCheck />
              Confirm
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

export default SettingsPage;
