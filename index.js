const { RPC_URL } = require("./config");
const fs = require("fs");
const ethers = require("ethers");

const getSomeFunds = async (srcWallet, address) => {
    let nonce = await srcWallet.getNonce();

    let t = await srcWallet.sendTransaction({
      to: address,
      value: ethers.parseEther("10"),
      gasLimit: 25000,
      gasPrice: ethers.parseUnits('10', "gwei"),
      nonce: nonce
    });
    console.log('F-', t.hash);
    await t.wait();
    return true;
}

async function main() {
    const walletsTxt = fs.readFileSync("./wallets.txt").toString();
    const walletsPvts = walletsTxt.split("\n");
    const provider = new ethers.JsonRpcProvider(RPC_URL);
    const wallet = new ethers.Wallet(walletsPvts[0], provider);

    for (let o = 0; o < 100000; o++) {
        try {
          let w1 = ethers.Wallet.createRandom(provider);
          console.log('K1-', w1.address)
          console.log('KP-', w1.privateKey)
          let wallets = ["0x17267eB1FEC301848d4B5140eDDCFC48945427Ab", "0xD1cFBbB140972530A3798fe1Ba11312eB8C99582", "0xc9728bFb36F8D2f9d39a5e7ce19AA11aF27dB440", "0x5EB1275822495570f48b8E573431D217d5708197"];
          let amounts = [ethers.parseEther("0.0000001"), ethers.parseEther("0.000001"), ethers.parseEther("0.000001"), ethers.parseEther("0.000001"), ethers.parseEther("0.00001"), ethers.parseEther("0.00001"), ethers.parseEther("0.00001"), ethers.parseEther("0.01"), ethers.parseEther("0.03"), ethers.parseEther("0.02")]
          let nonce = await w1.getNonce();
    
          let balance = await provider.getBalance(w1.address);
    
          if (Number(ethers.formatEther(balance)) < 10) {
            await getSomeFunds(wallet, w1.address);
          }
    
          for (let i = 0; i < 100; i++) {
            const index1 = Number(Number((Math.random() * 10) % (wallets.length - 1)).toFixed(0));
            const indexAmount1 = Number(Number((Math.random() * 10) % (amounts.length - 1)).toFixed(0));
            
            let t = await w1.sendTransaction({
              to: wallets[index1],
              value: amounts[indexAmount1],
              gasLimit: 25000,
              gasPrice: ethers.parseUnits('10', "gwei"),
              nonce: nonce++
            })
            console.log('1-', t.hash);
          }
        } catch (e) {
          console.log(e);
        }
    }
}

main();