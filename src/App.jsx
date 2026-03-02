import { useState } from 'react'
import './App.css'
import explorer from  "./data/folderData.js"
import Folder from './component/Folder.jsx';
import useTraverseTree from './hooks/use-travers-tree.jsx';

function App() {
  const [explorerData, setExplorerData] = useState(explorer);


  console.log(explorerData);

  const {insertNode}= useTraverseTree()

  const handleInsertNode=(folderId,item,isFolder)=>{
       const finalTree = insertNode(explorerData,folderId,item,isFolder);
       setExplorerData(finalTree)  
  }
  return (
    <>
  <Folder handleInsertNode={handleInsertNode}  explorer= {explorerData} abc= {"abc"}></Folder>
    
    </>
  )
}

export default App
