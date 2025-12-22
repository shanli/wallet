import { ethers } from 'ethers';
import type { Wallet } from '../types';
const connectMetaMask = async (): Promise<any> => {
    declare global {
    interface Window {
        ethereum?: {
        isMetaMask?: boolean;
        isCoinbaseWallet?: boolean;
        request: (args: { method: string; params?: any[] }) => Promise<any>;
        on: (event: string, callback: (arg: any) => void) => void;
        };
    }
    }
    try {
        const accounts = await window.ethereum?.request({
            method: 'eth_requestAccounts',
        });
        console.log('accounts===>', accounts);
        if (!accounts || accounts.length === 0) {
            throw new Error('No accounts found');
        }
        const provider = new ethers.BrowserProvider(window.ethereum!);
        const signer = await provider.getSigner();
        console.log('signer===>', signer);
        const address = await signer.getAddress();
        console.log('address===>', address);
        const { chainId } = await provider.getNetwork();
        console.log('chainId===>', chainId);
        window.ethereum?.on('accountsChanged', (newAccounts: string[]) => {
            if (newAccounts.length === 0) {
                console.log('newAccounts length===>', 0);
                // User disconnected their wallet
                window.dispatchEvent(new CustomEvent('wallet_disconnected'));
            } else {
                console.log('chainnewAccounts length===>', newAccounts.length);
                // User changed their account
                window.dispatchEvent(
                new CustomEvent('wallet_accountsChanged', {
                    detail: { accounts: newAccounts },
                })
                );
            }
        });
        window.ethereum?.on('chainChaged', (newChainIdHex: string[]) => {
            const newChainId = parseInt(chainIdHex, 16);
            console.log('newChainId===>', newChainId);
            window.dispatchEvent(
                new CustomEvent('wallet_chainChanged', {
                detail: { chainId: newChainId },
                })
            );
        });
        return {
            provider,
            signer,
            address,
            chainId,
         };
    }
    catch(e) {

    }
};

export const metaMaskWallet: Wallet = {
  id: 'metamask',
  name: 'MetaMask',
  icon: () => null, // This will be replaced with the actual icon component
  connector: connectMetaMask,
  installed: true,
  downloadUrl: 'https://metamask.io/download/',
  description: 'Connect to your MetaMask Wallet',
};

export default metaMaskWallet;