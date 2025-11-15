import { network } from "hardhat";

const { ethers } = await network.connect();

async function main() {
  const ticketPrice = ethers.parseEther("0.01");
  const maxPlayers = 3;
  const Lottery = await ethers.getContractFactory("Lottery");
  const lottery = await Lottery.deploy(ticketPrice, maxPlayers);
  await lottery.waitForDeployment();
  console.log("Lottery deployed to:", await lottery.getAddress());
  console.log("ABI:", JSON.stringify(Lottery.interface.formatJson()));
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
