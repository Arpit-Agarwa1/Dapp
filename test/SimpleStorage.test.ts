import { expect } from "chai";
import { ethers } from "hardhat";
import { SimpleStorage } from "../typechain-types";
import { HardhatEthersSigner } from "@nomicfoundation/hardhat-ethers/signers";

describe("SimpleStorage", function () {
  let simpleStorage: SimpleStorage;
  let owner: HardhatEthersSigner;
  let other: HardhatEthersSigner;

  beforeEach(async function () {
    [owner, other] = await ethers.getSigners();

    const SimpleStorageFactory = await ethers.getContractFactory("SimpleStorage");
    simpleStorage = await SimpleStorageFactory.deploy(10);
    await simpleStorage.waitForDeployment();
  });

  it("deploys with the initial value", async function () {
    expect(await simpleStorage.x()).to.equal(10);
    expect(await simpleStorage.getX()).to.equal(10);
    expect(await simpleStorage.lastUpdatedBy()).to.equal(owner.address);
  });

  it("updates x via setX and emits ValueChanged", async function () {
    await expect(simpleStorage.connect(other).setX(99))
      .to.emit(simpleStorage, "ValueChanged")
      .withArgs(other.address, 10, 99);

    expect(await simpleStorage.getX()).to.equal(99);
    expect(await simpleStorage.lastUpdatedBy()).to.equal(other.address);
  });

  it("increments x by 1", async function () {
    await expect(simpleStorage.increment())
      .to.emit(simpleStorage, "ValueChanged")
      .withArgs(owner.address, 10, 11);

    expect(await simpleStorage.getX()).to.equal(11);
  });

  it("resets x to zero", async function () {
    await expect(simpleStorage.reset())
      .to.emit(simpleStorage, "ValueChanged")
      .withArgs(owner.address, 10, 0);

    expect(await simpleStorage.getX()).to.equal(0);
  });
});
