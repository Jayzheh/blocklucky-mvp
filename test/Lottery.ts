import { expect } from "chai";
import { network } from "hardhat";

const { ethers } = await network.connect();

describe("Lottery", function () {
  let lottery: any;
  let owner: any;
  let player1: any;
  let player2: any;
  let player3: any;
  const ticketPrice = ethers.parseEther("0.01");
  const maxPlayers = 3;

  beforeEach(async function () {
    [owner, player1, player2, player3] = await ethers.getSigners();
    const Lottery = await ethers.getContractFactory("Lottery");
    lottery = await Lottery.deploy(ticketPrice, maxPlayers);
    await lottery.waitForDeployment();
  });

  it("should accept ticket from player at correct price", async function () {
    await expect(
      lottery.connect(player1).buyTicket({ value: ticketPrice })
    ).to.emit(lottery, "TicketBought").withArgs(player1.address, 1);

    expect(await lottery.players(0)).to.equal(player1.address);
  });

  it("should reject ticket if price incorrect", async function () {
    await expect(
      lottery.connect(player2).buyTicket({ value: ethers.parseEther("0.02") })
    ).to.be.revertedWith("Wrong ticket price");
  });

  it("should auto-close when maxPlayers reached", async function () {
    await lottery.connect(player1).buyTicket({ value: ticketPrice });
    await lottery.connect(player2).buyTicket({ value: ticketPrice });
    await lottery.connect(player3).buyTicket({ value: ticketPrice });
    expect(await lottery.isOpen()).to.equal(false);

    await expect(
      lottery.connect(owner).buyTicket({ value: ticketPrice })
    ).to.be.revertedWith("Lottery not open");
  });

  it("should pick a winner and pay the pot, then reset", async function () {
    await lottery.connect(player1).buyTicket({ value: ticketPrice });
    await lottery.connect(player2).buyTicket({ value: ticketPrice });
    await lottery.connect(player3).buyTicket({ value: ticketPrice });

    // Get initial balance of all players
    const players = [player1, player2, player3];
    const balancesBefore = await Promise.all(players.map(async player =>
      await ethers.provider.getBalance(player.address)
    ));

    // Pick winner
    const tx = await lottery.pickWinner();
    await tx.wait();

    const winner = await lottery.lastWinner();
    const balancesAfter = await Promise.all(players.map(async player =>
      await ethers.provider.getBalance(player.address)
    ));

    // Winner should have received ~0.03 ETH (less gas)
    const winnerIndex = players.findIndex(p => p.address === winner);
    expect(balancesAfter[winnerIndex]).to.be.gt(balancesBefore[winnerIndex]);

    // Should be open and empty after
    expect(await lottery.isOpen()).to.equal(true);
    expect(await lottery.getPlayers()).to.deep.equal([]);
  });

  it("should not allow pickWinner when lottery is open", async function () {
    await expect(lottery.pickWinner()).to.be.revertedWith("Lottery still open");
  });
});
