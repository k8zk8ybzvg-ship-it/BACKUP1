import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Shield } from 'lucide-react';

const AdminLink = () => {
  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 1, duration: 0.5 }}
      className="fixed bottom-4 right-4 z-[9999]"
    >
      <Link
        to="/admin"
        className="flex items-center gap-2 rounded-full bg-amber-500/90 backdrop-blur-sm px-4 py-2 text-slate-950 font-bold shadow-lg transition-all hover:scale-105 hover:bg-amber-500"
      >
        <Shield className="w-5 h-5" />
        <span className="text-sm">Admin</span>
      </Link>
    </motion.div>
  );
};

export default AdminLink;