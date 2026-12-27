/**
 * FootyMetrics — Verified Football Analytics & Probabilistic Predictions
 * Copyright (c) 2026 Ikechukwu Mbaliri (@iykrichie)
 * Licensed under the Apache License, Version 2.0 (see LICENSE and NOTICE).
 * SPDX-License-Identifier: Apache-2.0
 * Original Repository: https://github.com/iykrichie/FootyMetrics
 */

import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './styles/index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
