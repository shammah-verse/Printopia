import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useShop } from '../context/ShopContext';
import './Toast.css';

const Toast = () => {
  const { toast } = useShop();

  return (
    <AnimatePresence>
      {toast.visible && (
        <motion.div
          className="toast-container"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 50 }}
        >
          <div className="toast-message">
            {toast.message}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Toast;
