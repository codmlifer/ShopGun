const { contextBridge, ipcRenderer } = require('electron');
console.log('🔥🔥🔥 PRELOAD REALLY LOADED');

contextBridge.exposeInMainWorld('browser', {
  navigate: (url) => ipcRenderer.send('navigate', url),
  newTab: () => ipcRenderer.send('new-tab'),
  runScenario: () => ipcRenderer.send('run-scenario'),
  onProgressDown: (cb) => ipcRenderer.on('download-progress', percent => {
    cb(percent)
    console.log('🔥🔥🔥 PRELOAD REALLY LOADED');

  })
});

ipcRenderer.on('download-progress', percent => {
    cb(percent)
    console.log('🔥🔥🔥 PRELOAD REALLY LOADED');

  })

// contextBridge.exposeInMainWorld('downloads', {
//   onProgress: (cb) => ipcRenderer.on('download-progress', (_, percent) => {
//     cb(percent)
//     console.log('🔥🔥🔥 PRELOAD REALLY LOADED');

//   })
// });
window.addEventListener('DOMContentLoaded', () => {
  const replaceText = (selector, text) => {
    const element = document.getElementById(selector)
    if (element) element.innerText = text
  }

  for (const type of ['chrome', 'node', 'electron']) {
    replaceText(`${type}-version`, process.versions[type])
  }
})
