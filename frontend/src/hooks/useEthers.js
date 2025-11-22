import { useEffect, useState } from "react";
import { ethers } from "ethers";

const CHAIN_NAMES = {
  "0x1": "Ethereum Mainnet",
  "0x5": "Goerli",
  "0xaa36a7": "Sepolia",
  "0x13881": "Polygon Mumbai",
  "0x89": "Polygon",
  "0x38": "BSC",
};

export function useEthers() {
  const [provider, setProvider] = useState(null);
  const [signer, setSigner] = useState(null);
  const [address, setAddress] = useState("");
  const [chainId, setChainId] = useState("");

  useEffect(() => {
    if (!window.ethereum) return;
    
    const initProvider = () => {
      const p = new ethers.BrowserProvider(window.ethereum);
      setProvider(p);
    };
    
    initProvider();

    const handleAccountsChanged = (accounts) => {
      setAddress(accounts[0] || "");
    };

    const handleChainChanged = (chain) => {
      setChainId(chain);
    };

    window.ethereum.on?.("accountsChanged", handleAccountsChanged);
    window.ethereum.on?.("chainChanged", handleChainChanged);

    return () => {
      window.ethereum.removeListener?.("accountsChanged", handleAccountsChanged);
      window.ethereum.removeListener?.("chainChanged", handleChainChanged);
    };
  }, []);

  async function connect() {
    if (!window.ethereum) throw new Error("MetaMask not installed");
    const accounts = await window.ethereum.request({
      method: "eth_requestAccounts",
    });
    setAddress(accounts[0]);
    const p = new ethers.BrowserProvider(window.ethereum);
    setProvider(p);
    const s = await p.getSigner();
    setSigner(s);
    const chain = await window.ethereum.request({ method: "eth_chainId" });
    setChainId(chain);
    return { provider: p, signer: s, address: accounts[0], chain };
  }

  function humanChainName() {
    return CHAIN_NAMES[chainId] || chainId || "Unknown";
  }

  return { provider, signer, address, chainId, connect, humanChainName };
}
