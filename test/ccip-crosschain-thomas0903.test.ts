import { expect } from "chai";
import { ethers } from "hardhat";

describe("CCIP sender and receiver — thomas0903", () => {
  const sourceSelector = 16015286601757825753n;
  const destinationSelector = 10344971235874465080n;
  const amount = ethers.parseEther("0.01");
  const gasLimit = 200_000;
  const message = "Cross-chain settlement receipt";

  async function deploy() {
    const [owner, outsider] = await ethers.getSigners();
    const link = await ethers.deployContract("MockERC20", [
      "Chainlink",
      "LINK",
      18,
    ]);
    const sourceToken = await ethers.deployContract("MockERC20", [
      "CCIP-BnM source",
      "BnM",
      18,
    ]);
    const destinationToken = await ethers.deployContract("MockERC20", [
      "CCIP-BnM destination",
      "BnM",
      18,
    ]);
    const wrongDestinationToken = await ethers.deployContract("MockERC20", [
      "Unexpected destination token",
      "WRONG",
      18,
    ]);
    const sourceRouter = await ethers.deployContract(
      "MockCCIPRouterThomas0903"
    );
    const destinationRouter = await ethers.deployContract(
      "MockCCIPRouterThomas0903"
    );
    await sourceRouter.setSupported(destinationSelector, true);

    const receiver = await ethers.deployContract("CCIPReceiverThomas0903", [
      destinationRouter,
      sourceSelector,
      destinationToken,
    ]);
    const sender = await ethers.deployContract("CCIPSenderThomas0903", [
      sourceRouter,
      link,
      sourceToken,
      destinationSelector,
      receiver,
    ]);
    await receiver.setSenderAllowed(sender, true);

    return {
      owner,
      outsider,
      link,
      sourceToken,
      destinationToken,
      wrongDestinationToken,
      sourceRouter,
      destinationRouter,
      sender,
      receiver,
    };
  }

  it("quotes, sends, and records the same message ID on delivery", async () => {
    const {
      link,
      sourceToken,
      destinationToken,
      sourceRouter,
      destinationRouter,
      sender,
      receiver,
    } = await deploy();
    const fee = await sender.quote(message, amount, gasLimit);
    await link.mint(sender, fee);
    await sourceToken.mint(sender, amount);

    const sendTx = await sender.send(message, amount, gasLimit);
    const sendReceipt = await sendTx.wait();
    const event = sendReceipt!.logs
      .map((log) => {
        try {
          return sender.interface.parseLog(log);
        } catch {
          return null;
        }
      })
      .find((parsed) => parsed?.name === "MessageSent");
    const messageId = event!.args.messageId;

    expect(await link.balanceOf(sourceRouter)).to.equal(fee);
    expect(await sourceToken.balanceOf(sourceRouter)).to.equal(amount);

    await destinationToken.mint(destinationRouter, amount);
    await destinationRouter.deliver(
      receiver,
      messageId,
      sourceSelector,
      sender,
      destinationToken,
      amount,
      message
    );

    expect(await receiver.lastMessageId()).to.equal(messageId);
    expect(await destinationToken.balanceOf(receiver)).to.equal(amount);
    const record = await receiver.getMessage(messageId);
    expect(record.message).to.equal(message);
    expect(record.token).to.equal(await destinationToken.getAddress());
    expect(record.amount).to.equal(amount);
    expect(record.sourceSender).to.equal(await sender.getAddress());
    expect(record.sourceSelector).to.equal(sourceSelector);
    expect(record.received).to.equal(true);
  });

  it("allows only the owner to dispatch and requires enough LINK and tokens", async () => {
    const { outsider, link, sourceToken, sender } = await deploy();

    await expect(
      sender.connect(outsider).send(message, amount, gasLimit)
    ).to.be.revertedWithCustomError(sender, "OwnableUnauthorizedAccount");

    await expect(
      sender.send(message, amount, gasLimit)
    ).to.be.revertedWithCustomError(sender, "InsufficientBalance");

    const fee = await sender.quote(message, amount, gasLimit);
    await link.mint(sender, fee);
    await expect(
      sender.send(message, amount, gasLimit)
    ).to.be.revertedWithCustomError(sender, "InsufficientBalance");

    await sourceToken.mint(sender, amount);
    await expect(sender.send(message, amount, gasLimit)).to.emit(
      sender,
      "MessageSent"
    );
  });

  it("rejects direct calls, unexpected routes, senders, tokens, and duplicates", async () => {
    const {
      outsider,
      destinationToken,
      wrongDestinationToken,
      destinationRouter,
      sender,
      receiver,
    } = await deploy();
    const messageId = ethers.keccak256(ethers.toUtf8Bytes("message-id"));

    await expect(
      receiver.ccipReceive({
        messageId,
        sourceChainSelector: sourceSelector,
        sender: ethers.AbiCoder.defaultAbiCoder().encode(
          ["address"],
          [await sender.getAddress()]
        ),
        data: ethers.toUtf8Bytes(message),
        destTokenAmounts: [{ token: destinationToken, amount }],
      })
    ).to.be.revertedWithCustomError(receiver, "InvalidRouter");

    await destinationToken.mint(destinationRouter, amount * 4n);
    await wrongDestinationToken.mint(destinationRouter, amount);
    await expect(
      destinationRouter.deliver(
        receiver,
        messageId,
        sourceSelector + 1n,
        sender,
        destinationToken,
        amount,
        message
      )
    ).to.be.revertedWithCustomError(receiver, "WrongSource");

    await expect(
      destinationRouter.deliver(
        receiver,
        messageId,
        sourceSelector,
        outsider,
        destinationToken,
        amount,
        message
      )
    ).to.be.revertedWithCustomError(receiver, "SenderNotAllowed");

    await expect(
      destinationRouter.deliver(
        receiver,
        messageId,
        sourceSelector,
        sender,
        wrongDestinationToken,
        amount,
        message
      )
    ).to.be.revertedWithCustomError(receiver, "WrongToken");

    await destinationRouter.deliver(
      receiver,
      messageId,
      sourceSelector,
      sender,
      destinationToken,
      amount,
      message
    );
    await expect(
      destinationRouter.deliver(
        receiver,
        messageId,
        sourceSelector,
        sender,
        destinationToken,
        amount,
        message
      )
    ).to.be.revertedWithCustomError(receiver, "DuplicateMessage");
  });

  it("fails closed for malformed send inputs and unsupported destinations", async () => {
    const { sourceRouter, sender } = await deploy();

    await expect(
      sender.send("", amount, gasLimit)
    ).to.be.revertedWithCustomError(sender, "EmptyMessage");
    await expect(
      sender.send(message, 0, gasLimit)
    ).to.be.revertedWithCustomError(sender, "ZeroAmount");
    await expect(
      sender.send(message, amount, 49_999)
    ).to.be.revertedWithCustomError(sender, "UnsafeGasLimit");

    await sourceRouter.setSupported(destinationSelector, false);
    await expect(
      sender.send(message, amount, gasLimit)
    ).to.be.revertedWithCustomError(sender, "UnsupportedDestination");
  });
});
