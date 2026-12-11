"use client";

import { motion } from "framer-motion";
import "./LoadingScreen.css";

const codeLines = [
  "Initializing portfolio...",
  "Loading developer profile...",
  "Compiling creativity...",
  "Building digital experiences...",
  "Almost ready...",
];

export default function LoadingScreen() {
  return (
    <div className="loading-screen">
      <div className="loading-content">

        <motion.div
          className="loading-logo"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          ISHOLA<span>.</span>
        </motion.div>

        <div className="terminal-window">
          <div className="terminal-header">
            <div className="terminal-dots">
              <span />
              <span />
              <span />
            </div>

            <p>ishola@developer:~</p>
          </div>

          <div className="terminal-body">
            <p className="terminal-command">
              <span>❯</span> npm run build
            </p>

            {codeLines.map((line, index) => (
              <motion.p
                key={line}
                className="terminal-line"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  delay: index * 0.5,
                }}
              >
                <span className="terminal-check">✓</span> {line}
              </motion.p>
            ))}

            <span className="terminal-cursor">_</span>
          </div>
        </div>

        <div className="loading-footer">
          <span>CRAFTING DIGITAL EXPERIENCES</span>
          <span className="loading-status">LOADING...</span>
        </div>

        <div className="loading-progress">
          <motion.div
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{
              duration: 3,
              ease: "easeInOut",
              repeat: Infinity,
            }}
          />
        </div>

        <p className="loading-credit">
          Designed & Developed by <span>Ishola</span>
        </p>

      </div>
    </div>
  );
}