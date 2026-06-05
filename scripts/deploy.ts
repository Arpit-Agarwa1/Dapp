import { ethers } from "hardhat";

/** Deploy SimpleStorage with a starting value for local / testnet use. */
async function main(): Promise<void> {
  const initialValue = 42n;

  const SimpleStorage = await ethers.getContractFactory("SimpleStorage");
  const simpleStorage = await SimpleStorage.deploy(initialValue);
  await simpleStorage.waitForDeployment();

  const address = await simpleStorage.getAddress();
  console.log(`SimpleStorage deployed to ${address}`);
  console.log(`Initial x: ${await simpleStorage.getX()}`);
}

main().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
