import React, { useState } from 'react'

const Folder = (props) => {
  const { explorer,handleInsertNode } = props;
  const [expand, setExpand] = useState(false);
  const [showInput, setShowInput] = useState({
    visible: false,
    isFolder: null
  });


  const handleNewFolder = (e, isFolder) => {
    e.stopPropagation();
    setExpand(true)
    setShowInput(
      {
        visible: true,
        isFolder
      }
    )
  }

  const onAddFolder =(e)=>{
    if(e.keyCode===13 && e.target.value){
      //current folder id
      handleInsertNode(explorer.id, e.target.value,showInput.isFolder)
      setShowInput({...showInput,visible:false})
    }

  }

  if (explorer.isFolder) {
    return (
      <div>
        <div onClick={() => setExpand(!expand)}>
          <span>📁 {explorer.name}</span>
          <div>
            <button onClick={(e) => handleNewFolder(e, true)}>Folder +</button>
            <button onClick={(e) => handleNewFolder(e, false)}>File +</button>
          </div>
        </div>
 

        <div style={{ display: expand ? "block" : "none" }}>
                 {
          showInput.visible && (
            <div>
              <span>{showInput.isFolder? "📁":"📝"}</span>
              <input type='text'
              onKeyDown={onAddFolder}
              autoFocus 
              onBlur={()=> setShowInput({...showInput,visible:false})}
              />
            </div>
          )

        }

          {
            explorer.items.map((exp, index) => {
              return (<Folder handleInsertNode={handleInsertNode} key={index} explorer={exp} />)
            })
          }
        </div>
      </div>
    )
  } else {
    return (
      <div>
        <span>📄 {explorer.name}</span>
      </div>
    )
  }
}

export default Folder;