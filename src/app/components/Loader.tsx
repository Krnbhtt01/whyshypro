import { motion } from "framer-motion";

export function Loader() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ delay: 2.2, duration: 0.8 }}
      className="fixed inset-0 bg-white flex flex-col items-center justify-center gap-8 z-[9999]"
    >
      {/* Animated Loader */}
      <div className="custom-loader"></div>

      {/* Brand Name */}
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-3xl font-bold bg-gradient-to-r from-pink-500 to-pink-600 bg-clip-text text-transparent"
      >
        Whyshypro
      </motion.h1>
    </motion.div>
  );
}
