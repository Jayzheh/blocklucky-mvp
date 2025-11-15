"use client";

import { useLottery } from "@/hooks/useLottery";
import { useState } from "react";

export default function Home() {
  const { account, stats, loading, error, connectWallet, buyTicket, pickWinner } = useLottery();
  const [showAbout, setShowAbout] = useState(false);

  const formatAddress = (address: string) => {
    if (!address || address === "0x0000000000000000000000000000000000000000") {
      return "No winner yet";
    }
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 relative overflow-hidden">
      {/* Subtle wave pattern background */}
      <div className="absolute inset-0 opacity-5">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="wave" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
              <path d="M0 50 Q 25 25, 50 50 T 100 50" stroke="white" fill="none" strokeWidth="2"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#wave)" />
        </svg>
      </div>

      <div className="container mx-auto px-4 py-8 relative z-10">
        {/* Header with Eitherbay Branding */}
        <header className="mb-8 text-center">
          <div className="inline-block mb-4">
            <div className="flex items-center justify-center gap-3 mb-2">
              <span className="text-4xl">⚓</span>
              <h1 className="text-5xl font-bold bg-gradient-to-r from-amber-300 via-yellow-400 to-amber-300 bg-clip-text text-transparent">
                BlockLucky
              </h1>
              <span className="text-4xl">⚓</span>
            </div>
            <p className="text-xl text-sky-300 font-semibold">Eitherbay&apos;s Official Decentralized Lottery</p>
          </div>
          <div className="max-w-2xl mx-auto bg-blue-900/40 backdrop-blur border border-sky-400/30 rounded-lg p-4 mb-6">
            <p className="text-sky-200 text-sm">
              🌊 Welcome to the official decentralized lottery of Eitherbay — our transparent, smart contract-powered community lottery, open to all citizens for a better and fairer town experience.
            </p>
          </div>
        </header>

        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Main Lottery Section */}
            <div className="lg:col-span-2 space-y-6">
              {/* Wallet Connection */}
              <div className="bg-navy-800/60 backdrop-blur-lg rounded-2xl p-8 shadow-2xl border border-amber-400/30">
                {!account ? (
                  <div className="text-center">
                    <p className="text-sky-100 mb-4 text-lg">Connect your wallet to join Eitherbay&apos;s lottery</p>
                    <button
                      onClick={connectWallet}
                      className="w-full bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-600 hover:to-yellow-700 text-slate-900 font-bold py-4 px-8 rounded-xl transition-all duration-200 transform hover:scale-105 shadow-lg"
                    >
                      🔗 Connect MetaMask
                    </button>
                  </div>
                ) : (
                  <div className="text-center">
                    <p className="text-sky-300 text-sm mb-2 flex items-center justify-center gap-2">
                      <span className="text-green-400">●</span> Eitherbay Citizen Connected
                    </p>
                    <p className="text-white font-mono bg-black/30 px-4 py-2 rounded-lg inline-block border border-sky-500/30">
                      {formatAddress(account)}
                    </p>
                  </div>
                )}
              </div>

              {/* Error Message */}
              {error && (
                <div className="bg-red-900/30 border border-red-500/50 text-red-200 px-6 py-4 rounded-xl backdrop-blur">
                  ⚠️ {error}
                </div>
              )}

              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gradient-to-br from-blue-900/60 to-slate-800/60 backdrop-blur-lg rounded-xl p-6 border border-sky-400/30 shadow-xl">
                  <p className="text-sky-300 text-sm mb-1 flex items-center gap-2">
                    <span>🎫</span> Ticket Price
                  </p>
                  <p className="text-white text-2xl font-bold">{stats.ticketPrice} ETH</p>
                </div>
                <div className="bg-gradient-to-br from-amber-900/40 to-yellow-900/40 backdrop-blur-lg rounded-xl p-6 border border-amber-400/40 shadow-xl">
                  <p className="text-amber-200 text-sm mb-1 flex items-center gap-2">
                    <span>💰</span> Town Jackpot
                  </p>
                  <p className="text-amber-100 text-2xl font-bold">{stats.currentPot} ETH</p>
                </div>
                <div className="bg-gradient-to-br from-blue-900/60 to-slate-800/60 backdrop-blur-lg rounded-xl p-6 border border-sky-400/30 shadow-xl">
                  <p className="text-sky-300 text-sm mb-1 flex items-center gap-2">
                    <span>👥</span> Citizens in Round
                  </p>
                  <p className="text-white text-2xl font-bold">
                    {stats.totalPlayers} / {stats.maxPlayers}
                  </p>
                </div>
                <div className="bg-gradient-to-br from-slate-800/60 to-slate-900/60 backdrop-blur-lg rounded-xl p-6 border border-white/20 shadow-xl">
                  <p className="text-slate-300 text-sm mb-1 flex items-center gap-2">
                    <span>📊</span> Draw Status
                  </p>
                  <p className={`text-2xl font-bold ${stats.isOpen ? 'text-green-400' : 'text-orange-400'}`}>
                    {stats.isOpen ? '🟢 ACCEPTING' : '🔴 FULL'}
                  </p>
                </div>
              </div>

              {/* Last Winner */}
              <div className="bg-gradient-to-r from-purple-900/40 to-blue-900/40 backdrop-blur-lg rounded-xl p-6 border border-purple-400/30 shadow-xl">
                <p className="text-purple-200 text-sm mb-2 flex items-center gap-2">
                  <span>🏆</span> Last Lucky Eitherbay Resident
                </p>
                <p className="text-white font-mono text-lg">{formatAddress(stats.lastWinner)}</p>
              </div>

              {/* Info Box */}
              {stats.isOpen && stats.totalPlayers < stats.maxPlayers && (
                <div className="bg-sky-500/20 border border-sky-400/50 rounded-xl p-4 backdrop-blur">
                  <p className="text-sky-100 text-sm flex items-start gap-2">
                    <span className="text-lg">⛵</span>
                    <span>
                      Next draw in Eitherbay soon! Need {stats.maxPlayers - stats.totalPlayers} more citizen(s) to close this round.
                      All draws are fully transparent and on-chain.
                    </span>
                  </p>
                </div>
              )}

              {!stats.isOpen && stats.totalPlayers === stats.maxPlayers && (
                <div className="bg-amber-500/20 border border-amber-400/50 rounded-xl p-4 backdrop-blur">
                  <p className="text-amber-100 text-sm flex items-start gap-2">
                    <span className="text-lg">🎰</span>
                    <span>
                      Round is full! Ready to draw a winner for the Eitherbay community.
                    </span>
                  </p>
                </div>
              )}

              {/* Action Buttons */}
              {account && (
                <div className="grid grid-cols-2 gap-4">
                  <button
                    onClick={buyTicket}
                    disabled={loading || !stats.isOpen}
                    className="bg-gradient-to-r from-emerald-600 to-green-700 hover:from-emerald-700 hover:to-green-800 disabled:from-gray-600 disabled:to-gray-700 disabled:cursor-not-allowed text-white font-bold py-5 px-6 rounded-xl transition-all duration-200 transform hover:scale-105 disabled:hover:scale-100 shadow-lg border border-green-400/30"
                    title={!stats.isOpen ? "Round is full - max citizens reached" : ""}
                  >
                    {loading ? "⏳ Processing..." : "🎫 Buy Ticket"}
                  </button>
                  <button
                    onClick={pickWinner}
                    disabled={loading || stats.isOpen || stats.totalPlayers !== stats.maxPlayers}
                    className="bg-gradient-to-r from-amber-600 to-orange-700 hover:from-amber-700 hover:to-orange-800 disabled:from-gray-600 disabled:to-gray-700 disabled:cursor-not-allowed text-white font-bold py-5 px-6 rounded-xl transition-all duration-200 transform hover:scale-105 disabled:hover:scale-100 shadow-lg border border-amber-400/30"
                    title={stats.isOpen ? `Need ${stats.maxPlayers - stats.totalPlayers} more citizen(s)` : stats.totalPlayers !== stats.maxPlayers ? "Not enough citizens" : ""}
                  >
                    {loading ? "⏳ Processing..." : "🎲 Draw Winner"}
                  </button>
                </div>
              )}
            </div>

            {/* Right Sidebar - About & Transparency */}
            <div className="space-y-6">
              {/* About Eitherbay */}
              <div className="bg-slate-800/60 backdrop-blur-lg rounded-xl p-6 border border-amber-400/30 shadow-xl">
                <button
                  onClick={() => setShowAbout(!showAbout)}
                  className="w-full text-left flex items-center justify-between mb-4"
                >
                  <h3 className="text-xl font-bold text-amber-300 flex items-center gap-2">
                    <span>📜</span> About This Lottery
                  </h3>
                  <span className="text-amber-300">{showAbout ? '▼' : '▶'}</span>
                </button>
                {showAbout && (
                  <div className="text-sky-100 text-sm space-y-3 animate-fadeIn">
                    <p>
                      This MVP simulates Eitherbay&apos;s transparent, smart contract-powered local lottery—open to all for a better and fairer town experience.
                    </p>
                    <p>
                      All draws and pots are fully public, on-chain, and random for demonstration purposes. Every citizen can verify the fairness of each draw.
                    </p>
                    <p className="text-amber-200 font-semibold">
                      🌊 Built on Ethereum for maximum transparency and trust.
                    </p>
                  </div>
                )}
              </div>

              {/* Public State Panel */}
              <div className="bg-slate-800/60 backdrop-blur-lg rounded-xl p-6 border border-sky-400/30 shadow-xl">
                <h3 className="text-xl font-bold text-sky-300 mb-4 flex items-center gap-2">
                  <span>🔍</span> Public Transparency
                </h3>
                <div className="space-y-3 text-sm">
                  <div className="bg-black/20 rounded-lg p-3 border border-sky-500/20">
                    <p className="text-sky-200 mb-1">Contract Address:</p>
                    <p className="text-white font-mono text-xs break-all">
                      0x5FbDB2315678afecb367f032d93F642f64180aa3
                    </p>
                  </div>
                  <div className="text-sky-100 space-y-2">
                    <p className="flex items-center gap-2">
                      <span className="text-green-400">✓</span> All draws are verifiable on-chain
                    </p>
                    <p className="flex items-center gap-2">
                      <span className="text-green-400">✓</span> Anyone in Eitherbay can view the jackpot
                    </p>
                    <p className="flex items-center gap-2">
                      <span className="text-green-400">✓</span> Registered citizens visible for each draw
                    </p>
                    <p className="flex items-center gap-2">
                      <span className="text-green-400">✓</span> All contract actions are public
                    </p>
                  </div>
                </div>
              </div>

              {/* Contract Limitations */}
              <div className="bg-yellow-900/30 backdrop-blur-lg rounded-xl p-6 border border-yellow-500/30 shadow-xl">
                <h3 className="text-lg font-bold text-yellow-300 mb-3 flex items-center gap-2">
                  <span>⚠️</span> Limitations
                </h3>
                <ul className="text-yellow-100 text-xs space-y-2">
                  <li className="flex items-start gap-2">
                    <span>•</span>
                    <span>Randomness uses block.prevrandao (not production-ready)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span>•</span>
                    <span>Requires exact number of citizens to draw winner</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span>•</span>
                    <span>No access control on pickWinner function</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span>•</span>
                    <span>For local testing only (Hardhat network)</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Footer */}
          <footer className="mt-12 text-center pb-6">
            <div className="bg-slate-900/40 backdrop-blur border border-white/10 rounded-lg p-6 max-w-3xl mx-auto">
              <p className="text-slate-400 text-sm mb-2">
                🏛️ This MVP dApp was developed for the BlockLucky/Eitherbay assignment.
              </p>
              <p className="text-slate-500 text-xs">
                Not for production use or real funds. For demonstration and educational purposes only.
              </p>
              <div className="mt-4 flex items-center justify-center gap-6 text-xs text-slate-500">
                <span className="flex items-center gap-1">
                  <span>⚓</span> Eitherbay Harbor Town
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <span>⛓️</span> Ethereum Smart Contracts
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <span>🌊</span> Built with transparency
                </span>
              </div>
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
}
