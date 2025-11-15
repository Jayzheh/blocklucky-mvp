export const CONTRACT_ADDRESS = "0x5FbDB2315678afecb367f032d93F642f64180aa3";

export const CONTRACT_ABI = [
  {
    "type": "constructor",
    "stateMutability": "undefined",
    "payable": false,
    "inputs": [
      { "type": "uint256", "name": "_ticketPrice" },
      { "type": "uint256", "name": "_maxPlayers" }
    ]
  },
  {
    "type": "event",
    "anonymous": false,
    "name": "TicketBought",
    "inputs": [
      { "type": "address", "name": "player", "indexed": true },
      { "type": "uint256", "name": "totalPlayers", "indexed": false }
    ]
  },
  {
    "type": "event",
    "anonymous": false,
    "name": "WinnerPicked",
    "inputs": [
      { "type": "address", "name": "winner", "indexed": true },
      { "type": "uint256", "name": "amount", "indexed": false }
    ]
  },
  {
    "type": "function",
    "name": "buyTicket",
    "constant": false,
    "stateMutability": "payable",
    "payable": true,
    "inputs": [],
    "outputs": []
  },
  {
    "type": "function",
    "name": "getPlayers",
    "constant": true,
    "stateMutability": "view",
    "payable": false,
    "inputs": [],
    "outputs": [{ "type": "address[]", "name": "" }]
  },
  {
    "type": "function",
    "name": "getPot",
    "constant": true,
    "stateMutability": "view",
    "payable": false,
    "inputs": [],
    "outputs": [{ "type": "uint256", "name": "" }]
  },
  {
    "type": "function",
    "name": "getTicketPrice",
    "constant": true,
    "stateMutability": "view",
    "payable": false,
    "inputs": [],
    "outputs": [{ "type": "uint256", "name": "" }]
  },
  {
    "type": "function",
    "name": "isLotteryOpen",
    "constant": true,
    "stateMutability": "view",
    "payable": false,
    "inputs": [],
    "outputs": [{ "type": "bool", "name": "" }]
  },
  {
    "type": "function",
    "name": "isOpen",
    "constant": true,
    "stateMutability": "view",
    "payable": false,
    "inputs": [],
    "outputs": [{ "type": "bool", "name": "" }]
  },
  {
    "type": "function",
    "name": "lastWinner",
    "constant": true,
    "stateMutability": "view",
    "payable": false,
    "inputs": [],
    "outputs": [{ "type": "address", "name": "" }]
  },
  {
    "type": "function",
    "name": "maxPlayers",
    "constant": true,
    "stateMutability": "view",
    "payable": false,
    "inputs": [],
    "outputs": [{ "type": "uint256", "name": "" }]
  },
  {
    "type": "function",
    "name": "pickWinner",
    "constant": false,
    "payable": false,
    "inputs": [],
    "outputs": []
  },
  {
    "type": "function",
    "name": "players",
    "constant": true,
    "stateMutability": "view",
    "payable": false,
    "inputs": [{ "type": "uint256", "name": "" }],
    "outputs": [{ "type": "address", "name": "" }]
  },
  {
    "type": "function",
    "name": "ticketPrice",
    "constant": true,
    "stateMutability": "view",
    "payable": false,
    "inputs": [],
    "outputs": [{ "type": "uint256", "name": "" }]
  }
];
