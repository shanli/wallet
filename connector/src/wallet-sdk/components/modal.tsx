import React, { useEffect } from 'react';
import type { WalletModalProps } from '../types';
import WalletButton from './walletButton';
const WalletModal: React.FC<WalletModalProps> = ({
  isOpen,
  onClose,
  wallets,
  onSelectWallet,
  connecting,
  error,
}) => {
    useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[rgba(0,0,0,0.5)] bg-opacity-50 backdrop-blur-sm transition-opacity duration-300 ease-in-out">
      <div 
        className="relative bg-white dark:bg-gray-800 rounded-2xl shadow-xl max-w-md w-full p-6 mx-auto transform transition-all duration-300 ease-in-out"
        onClick={(e) => e.stopPropagation()}
      >
        {/* eeee */}
        {/* Header */}
       


        {/* Wallet options */}
        <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-1">
          {wallets.map((wallet) => (
            <WalletButton
              key={wallet.id}
              wallet={wallet}
              onClick={() => onSelectWallet(wallet.id)}
              disabled={connecting}
            />
            // <div> {wallet.name} </div>
          ))}
        </div>

        
      </div>
    </div>
  );
}
export default WalletModal;