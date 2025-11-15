"use client";

import { useState, useEffect } from "react";
import { ethers } from "ethers";
import { CONTRACT_ADDRESS, CONTRACT_ABI } from "@/lib/constants";

export interface LotteryStats {
  ticketPrice: string;
  totalPlayers: number;
  lastWinner: string;
  currentPot: string;
  isOpen: boolean;
  maxPlayers: number;
}

export const useLottery = () => {
  const [account, setAccount] = useState<string>("");
  const [stats, setStats] = useState<LotteryStats>({
    ticketPrice: "0",
    totalPlayers: 0,
    lastWinner: "0x0000000000000000000000000000000000000000",
    currentPot: "0",
    isOpen: false,
    maxPlayers: 0,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>("");

  // Connect wallet
  const connectWallet = async () => {
    try {
      if (typeof window.ethereum === "undefined") {
        setError("Please install MetaMask!");
        return;
      }

      const provider = new ethers.BrowserProvider(window.ethereum);
      const accounts = await provider.send("eth_requestAccounts", []);
      setAccount(accounts[0]);
      setError("");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to connect wallet");
    }
  };

  // Load lottery stats
  const loadStats = async () => {
    try {
      if (typeof window.ethereum === "undefined") return;

      const provider = new ethers.BrowserProvider(window.ethereum);

      // Check if we're on the correct network (Chain ID 31337 for Hardhat)
      const network = await provider.getNetwork();
      if (network.chainId !== BigInt(31337)) {
        setError("Please switch to Hardhat Local network (Chain ID: 31337)");
        return;
      }

      const contract = new ethers.Contract(
        CONTRACT_ADDRESS,
        CONTRACT_ABI,
        provider
      );

      // Check if contract exists at address
      const code = await provider.getCode(CONTRACT_ADDRESS);
      if (code === "0x") {
        setError("Contract not deployed. Please run: npx hardhat run scripts/deploy.ts --network localhost");
        return;
      }

      const [ticketPrice, players, lastWinner, pot, isOpen, maxPlayers] =
        await Promise.all([
          contract.getTicketPrice(),
          contract.getPlayers(),
          contract.lastWinner(),
          contract.getPot(),
          contract.isOpen(),
          contract.maxPlayers(),
        ]);

      setStats({
        ticketPrice: ethers.formatEther(ticketPrice),
        totalPlayers: players.length,
        lastWinner,
        currentPot: ethers.formatEther(pot),
        isOpen,
        maxPlayers: Number(maxPlayers),
      });

      // Clear any previous errors on successful load
      setError("");
    } catch (err: unknown) {
      console.error("Error loading stats:", err);
      if (err instanceof Error && err.message.includes("could not decode result data")) {
        setError("Contract not found. Ensure Hardhat node is running and contract is deployed.");
      }
    }
  };

  // Buy ticket
  const buyTicket = async () => {
    try {
      if (!account) {
        setError("Please connect your wallet first");
        return;
      }

      if (typeof window.ethereum === "undefined") {
        setError("Please install MetaMask!");
        return;
      }

      setLoading(true);
      setError("");

      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const contract = new ethers.Contract(
        CONTRACT_ADDRESS,
        CONTRACT_ABI,
        signer
      );

      const ticketPrice = await contract.getTicketPrice();
      const tx = await contract.buyTicket({ value: ticketPrice });
      await tx.wait();

      await loadStats();
      setLoading(false);
    } catch (err: unknown) {
      setLoading(false);
      setError(err instanceof Error ? err.message : "Failed to buy ticket");
    }
  };

  // Pick winner
  const pickWinner = async () => {
    try {
      if (!account) {
        setError("Please connect your wallet first");
        return;
      }

      if (typeof window.ethereum === "undefined") {
        setError("Please install MetaMask!");
        return;
      }

      setLoading(true);
      setError("");

      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const contract = new ethers.Contract(
        CONTRACT_ADDRESS,
        CONTRACT_ABI,
        signer
      );

      const tx = await contract.pickWinner();
      await tx.wait();

      await loadStats();
      setLoading(false);
    } catch (err: unknown) {
      setLoading(false);
      if (err instanceof Error) {
        // Parse common contract errors
        if (err.message.includes("Lottery still open")) {
          setError("Cannot pick winner: Lottery is still open. Need more players to close it.");
        } else if (err.message.includes("Not enough players")) {
          setError("Cannot pick winner: Not enough players have joined.");
        } else {
          setError(err.message);
        }
      } else {
        setError("Failed to pick winner");
      }
    }
  };

  // Listen for account changes
  useEffect(() => {
    if (typeof window.ethereum !== "undefined") {
      window.ethereum.on("accountsChanged", (...args: unknown[]) => {
        const accounts = args[0] as string[];
        setAccount(accounts[0] || "");
      });
    }

    return () => {
      if (typeof window.ethereum !== "undefined") {
        window.ethereum.removeAllListeners("accountsChanged");
      }
    };
  }, []);

  // Load stats periodically
  useEffect(() => {
    loadStats();
    const interval = setInterval(loadStats, 5000);
    return () => clearInterval(interval);
  }, []);

  return {
    account,
    stats,
    loading,
    error,
    connectWallet,
    buyTicket,
    pickWinner,
  };
};
