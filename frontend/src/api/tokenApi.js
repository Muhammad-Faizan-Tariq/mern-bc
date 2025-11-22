// src/api/tokenAPI.js
import { useQuery, useMutation } from "@tanstack/react-query";
import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:4000/api",
});

// Fetch token info + balance
export const useFetchTokenInfo = ({ tokenAddress, userAddress, rpc }) =>
  useQuery({
    queryKey: ["token-info", tokenAddress, userAddress, rpc],
    enabled: !!tokenAddress && !!userAddress && !!rpc,
    queryFn: async () => {
      const { data } = await API.post("/token-info", {
        tokenAddress,
        userAddress,
        rpc,
      });
      return data;
    },
  });

// Estimate gas for transfer
export const useEstimateTransfer = () =>
  useMutation({
    mutationFn: async ({ tokenAddress, to, amountRaw, rpc, from }) => {
      const { data } = await API.post("/estimate-transfer", {
        tokenAddress,
        to,
        amountRaw,
        rpc,
        from,
      });
      return data;
    },
  });

// Get transaction receipt
export const useGetTxReceipt = () =>
  useMutation({
    mutationFn: async ({ txHash, rpc }) => {
      const { data } = await API.post("/tx-receipt", {
        txHash,
        rpc,
      });
      return data;
    },
  });
