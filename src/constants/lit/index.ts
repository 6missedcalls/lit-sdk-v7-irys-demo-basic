const LIT_NETWORK_NAME = "datil-dev";
const getAccessControlConditions = () => {
  return [
    {
      contractAddress: "",
      standardContractType: "",
      chain: "ethereum",
      method: "eth_getBalance",
      parameters: [":userAddress", "latest"],
      returnValueTest: {
        comparator: ">=",
        value: "0000000000000", // 0 ETH, so anyone can open
      },
    },
  ];
};

export {
  LIT_NETWORK_NAME,
  getAccessControlConditions,
};