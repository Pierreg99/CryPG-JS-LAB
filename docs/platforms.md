# Desktop, mobile and graphics / Plattformen
Priority: preserve the responsive local browser studio, then package it without widening the trust boundary.
Electron: local bundled renderer, context isolation, no Node integration in renderer, explicit IPC allowlist.
Tauri: explicit capabilities, local assets, no shell execution.
Capacitor / React Native / Expo: dedicated packaging and device validation; do not pretend localhost on desktop resolves to the mobile device.
Three.js: injected adapter currently tested only against a mock; real renderer, disposal and GPU checks are still required.
React/Vue/Angular/Svelte/Solid: independent framework examples with pinned lockfiles and isolated build jobs are planned. No native packages or framework builds claimed in this batch.
