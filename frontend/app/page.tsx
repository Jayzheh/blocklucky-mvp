"use client";

import { useLottery } from "@/hooks/useLottery";

export default function Home() {
  const { account, stats, loading, error, connectWallet, buyTicket, pickWinner } = useLottery();

  const formatAddress = (address: string) => {
    if (!address || address === "0x0000000000000000000000000000000000000000") {
      return "None";
    }
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <header className="mb-12 text-center">
          <h1 className="text-5xl font-bold text-white mb-4">BlockLucky</h1>
          <p className="text-slate-300 text-lg">Decentralized Lottery on Ethereum</p>
        </header>

        {/* Main Card */}
        <div className="max-w-2xl mx-auto">
          {/* Wallet Connection */}
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 mb-6 shadow-xl border border-white/20">
            {!account ? (
              <div className="text-center">
                <p className="text-white mb-4">Connect your wallet to participate</p>
                <button
                  onClick={connectWallet}
                  className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold py-4 px-8 rounded-xl transition-all duration-200 transform hover:scale-105"
                >
                  Connect MetaMask
                </button>
              </div>
            ) : (
              <div className="text-center">
                <p className="text-slate-300 text-sm mb-2">Connected Wallet</p>
                <p className="text-white font-mono bg-black/20 px-4 py-2 rounded-lg inline-block">
                  {formatAddress(account)}
                </p>
              </div>
            )}
          </div>

          {/* Error Message */}
          {error && (
            <div className="bg-red-500/20 border border-red-500 text-red-200 px-6 py-4 rounded-xl mb-6">
              {error}
            </div>
          )}

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
              <p className="text-slate-300 text-sm mb-1">Ticket Price</p>
              <p className="text-white text-2xl font-bold">{stats.ticketPrice} ETH</p>
            </div>
            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
              <p className="text-slate-300 text-sm mb-1">Current Pot</p>
              <p className="text-white text-2xl font-bold">{stats.currentPot} ETH</p>
            </div>
            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
              <p className="text-slate-300 text-sm mb-1">Players</p>
              <p className="text-white text-2xl font-bold">
                {stats.totalPlayers} / {stats.maxPlayers}
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
              <p className="text-slate-300 text-sm mb-1">Status</p>
              <p className={`text-2xl font-bold ${stats.isOpen ? 'text-green-400' : 'text-red-400'}`}>
                {stats.isOpen ? 'OPEN' : 'CLOSED'}
              </p>
            </div>
          </div>

          {/* Last Winner */}
          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 mb-6">
            <p className="text-slate-300 text-sm mb-2">Last Winner</p>
            <p className="text-white font-mono text-lg">{formatAddress(stats.lastWinner)}</p>
          </div>

          {/* Action Buttons */}
          {account && (
            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={buyTicket}
                disabled={loading || !stats.isOpen}
                className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 disabled:from-gray-500 disabled:to-gray-600 disabled:cursor-not-allowed text-white font-semibold py-4 px-6 rounded-xl transition-all duration-200 transform hover:scale-105 disabled:hover:scale-100"
              >
                {loading ? "Processing..." : "Buy Ticket"}
              </button>
              <button
                onClick={pickWinner}
                disabled={loading || stats.totalPlayers === 0}
                className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 disabled:from-gray-500 disabled:to-gray-600 disabled:cursor-not-allowed text-white font-semibold py-4 px-6 rounded-xl transition-all duration-200 transform hover:scale-105 disabled:hover:scale-100"
              >
                {loading ? "Processing..." : "Pick Winner"}
              </button>
            </div>
          )}

          {/* Info */}
          <div className="mt-8 text-center">
            <p className="text-slate-400 text-sm">
              Smart Contract: <span className="font-mono">{formatAddress("0x5FbDB2315678afecb367f032d93F642f64180aa3")}</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
