import { useState } from 'react'
import './App.css'
import explorer from  "./data/folderData.js"
import Folder from './component/Folder.jsx';

function App() {
  const [explorerData, setExplorerData] = useState(explorer);


  console.log(explorerData);

  return (
    <>
  <Folder explorer= {explorerData} abc= {"abc"}></Folder>
    
    </>
  )
}

export default App
