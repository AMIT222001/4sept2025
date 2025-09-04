import axios from "axios";
import dotenv from "dotenv";
dotenv.config();

const API_KEY = process.env.API_KEY;

export const getTokenDetail = async (req, res) => {
  const tokenAddress = req.params.id;

  const options = {
    method: "GET",
    url: `https://deep-index.moralis.io/api/v2.2/erc20/metadata`,
    headers: {
      accept: "application/json",
      "X-API-Key": API_KEY,
    },
    params: {
      chain: "eth",
      "addresses[0]": tokenAddress, // safer than encoding manually
    },
  };

  try {
    const response = await axios.request(options);
    const data = response.data[0];

    if (!data) {
      return res
        .status(404)
        .json({ success: false, message: "Token not found" });
    }

    const result = {
      address: data.address,
      name: data.name,
      symbol: data.symbol,
    };

    res.status(200).json(result);
    console.log("✅ Token Detail:", result);
  } catch (err) {
    console.error("❌ API Error:", err.message);
    res
      .status(err.response?.status || 500)
      .json({ success: false, error: err.message });
  }
};
export const getTokenCurrentPrice = async (req, res) => {
  const tokenAddress = req.params.id;
  const options = {
    method: "GET",
    url: `https://deep-index.moralis.io/api/v2.2/erc20/${tokenAddress}/price`,
    headers: {
      accept: "application/json",
      "X-API-Key": API_KEY,
    },
    params: {
      chain: "eth", // required
      include: "percent_change", // optional
    },
  };

  try {
    const response = await axios.request(options);
    const data = response.data;

    const result = {
      usdPrice: data.usdPrice,
      usdPriceFormatted: data.usdPriceFormatted,
      change24hr: data["24hrPercentChange"],
      tokenAddress: data.tokenAddress,
    };

    res.status(200).json(result);
    console.log("✅ Token Detail:", result);
  } catch (err) {
    console.error("❌ API Error:", err.message);
    res
      .status(err.response?.status || 500)
      .json({ success: false, error: err.message });
  }
};

export const getNftDetail = async (req, res) => {
  const tokenAddress = req.params.address;
  const tokenId = req.params.id;
  const options = {
    method: "GET",
    url: `https://deep-index.moralis.io/api/v2/nft/${tokenAddress}/${tokenId}`,
    headers: {
      accept: "application/json",
      "X-API-Key": API_KEY,
    },
    params: {
      chain: "eth", // required
      format: "decimal", // token ID format
      normalizeMetadata: true, // parse metadata JSON automatically
      media_items: false, // optional, whether to include media items
    },
  };

  try {
    const response = await axios.request(options);
    const data = response.data;

    const result = {
      amount: data.amount,
      token_id: data.token_id,
      token_address: data.token_address,
      contract_type: data.contract_type,
      name: data.name,
      symbol: data.MOONBIRD,
    };

    res.status(200).json(result);
    console.log("✅ Token Detail:", result);
  } catch (err) {
    console.error("❌ API Error:", err.message);
    res
      .status(err.response?.status || 500)
      .json({ success: false, error: err.message });
  }
};

export const getTransactionHistory = async (req, res) => {
  const walletAddress = req.params.address;

  const options = {
    method: "GET",
    url: `https://deep-index.moralis.io/api/v2.2/wallets/${walletAddress}/history`,
    headers: {
      accept: "application/json",
      "X-API-Key": API_KEY,
    },
    params: {
      chain: "eth", // "eth" instead of 0x1 works for Moralis
      order: "desc", // descending order
      limit: 2, // optional, number of txns to fetch
    },
  };

  try {
    const response = await axios.request(options);
    let data = response.data;
    data = data.result;
    const result = data.map((e) => ({
      hash: e.hash,
      nonce: e.nonce,
      gas: e.gas,
      gas_price: e.gas_price,
      block_timestamp: e.block_timestamp,
      transaction_fee: e.transaction_fee,
      from: e.native_transfers[0]["from_address"],
      to: e.native_transfers[0]["to_address"],
      category: e.category,
    }));

    console.log(result);
    res.status(200).json(result);
  } catch (err) {
    console.error("❌ API Error:", err.message);
  }
};
