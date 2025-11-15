// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract Lottery {
    // --- State ---
    uint256 public immutable ticketPrice;
    uint256 public immutable maxPlayers;
    address[] public players;
    bool public isOpen;
    address public lastWinner;

    // --- Events ---
    event TicketBought(address indexed player, uint256 totalPlayers);
    event WinnerPicked(address indexed winner, uint256 amount);

    // --- Constructor ---
    constructor(uint256 _ticketPrice, uint256 _maxPlayers) {
        ticketPrice = _ticketPrice;
        maxPlayers = _maxPlayers;
        isOpen = true;
    }

    // --- Public methods ---
    function buyTicket() external payable {
        require(isOpen, "Lottery not open");
        require(msg.value == ticketPrice, "Wrong ticket price");
        require(players.length < maxPlayers, "Max players reached");

        players.push(msg.sender);
        emit TicketBought(msg.sender, players.length);
        if (players.length == maxPlayers) {
            isOpen = false;
        }
    }

    function pickWinner() external {
        require(!isOpen, "Lottery still open");
        require(players.length == maxPlayers, "Not enough players");

        // Pseudo-random draw (NOT READY FOR PRODUCTION!)
        bytes32 rand = keccak256(
            abi.encodePacked(block.prevrandao, block.timestamp, players.length)
        );
        uint256 winnerIndex = uint256(rand) % players.length;
        address winner = players[winnerIndex];
        uint256 prize = address(this).balance;

        lastWinner = winner;
        emit WinnerPicked(winner, prize);

        // Reset before transfer to prevent reentrancy
        delete players;
        isOpen = true;

        (bool success, ) = winner.call{value: prize}("");
        require(success, "Transfer failed");
    }

    // --- View functions ---
    function getPlayers() external view returns (address[] memory) {
        return players;
    }

    function getPot() external view returns (uint256) {
        return address(this).balance;
    }

    function getTicketPrice() external view returns (uint256) {
        return ticketPrice;
    }

    function isLotteryOpen() external view returns (bool) {
        return isOpen;
    }
}
