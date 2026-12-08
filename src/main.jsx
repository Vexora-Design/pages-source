import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.jsx';
import '@fontsource-variable/vazirmatn';
import './styles.css';
const root = document.getElementById('root');
const tree = <React.StrictMode><App /></React.StrictMode>;
if(root){
 if(root.hasChildNodes()) hydrateRoot(root,tree);
 else createRoot(root).render(tree);
}else{
 import('./motion.js').then(m=>m.initMotion()).catch(()=>{});
 import('./carousel.js').then(m=>m.initCarousels()).catch(()=>{});
}

// Delegated binding also covers dynamically filtered galleries and static case studies.
import('./fancybox.js').then(m=>m.initFancybox()).catch(()=>{});
