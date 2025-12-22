import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { WalletProvider } from './wallet-sdk/providers';
import type { Wallet } from './wallet-sdk/types';
import {ConnectButton}  from './wallet-sdk'
import metaMaskWallet from './wallet-sdk/connectors/metamask';


const chains = [
  {
    id: 1,
    name: 'Ethereum',
    rpcUrl: 'https://eth-mainnet.g.alchemy.com/v2/your-api-key',
    currency: {
      name: 'Ether',
      symbol: 'ETH',
      decimals: 18,
    },
    blockExplorer: {
      name: 'Etherscan',
      url: 'https://etherscan.io',
    },
  },
  {
    id: 11155111,
    name: 'Sepolia',
    rpcUrl: 'https://sepolia.infura.io/v3/d8ed0bd1de8242d998a1405b6932ab33',
    currency: {
      name: 'Sepolia Ether',
      symbol: 'ETH',
      decimals: 18,
    },
    blockExplorer: {
      name: 'Etherscan',
      url: 'https://sepolia.etherscan.io',
    },
  },
];
// const wallets: Wallet[] = [{
//    id: 'metamask',
//   name: 'MetaMask',
//   icon: () => null, // This will be replaced with the actual icon component
//   connector: () => Promise.resolve(),
//   installed: true,
//   downloadUrl: 'https://metamask.io/download/',
//   description: 'Connect to your MetaMask Wallet',
// }]//[metaMaskWallet, coinbaseWallet];
const wallets: Wallet[] = [metaMaskWallet]
function App() {
  const [count, setCount] = useState(0)
  const handleConnect = (address: string, chainId: number) => {
    console.log(`钱包已连接: ${address} 在链 ${chainId}`);
  };

  const handleDisconnect = () => {
    console.log('钱包已断开连接');
  };

  const handleChainSwitch = (fromChainId: number, toChainId: number) => {
    console.log(`网络切换: ${fromChainId} → ${toChainId}`);
  };

  const handleBalanceChange = (balance: string) => {
    console.log(`余额更新: ${balance}`);
  };
  return (
    <>
    <WalletProvider chains={chains} wallets={wallets}>
      <div className='bg-[#f40] h-10 w-20'>test</div>
      <ConnectButton 
        onConnect={handleConnect}
        onDisconnect={handleDisconnect}
        onChainSwitch={handleChainSwitch}
        onBalanceChange={handleBalanceChange}
      />
    </WalletProvider>
    
      {/* <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p> */}
    </>
  )
}

export default App
