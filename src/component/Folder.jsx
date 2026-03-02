import React, { useState } from 'react'
import "./Folder.css";

const Folder = (props) => {
  const { explorer, handleInsertNode } = props;
  const [expand, setExpand] = useState(false);
  const [showInput, setShowInput] = useState({
    visible: false,
    isFolder: null
  });

  const handleNewFolder = (e, isFolder) => {
    e.stopPropagation();
    setExpand(true);
    setShowInput({
      visible: true,
      isFolder
    });
  };

  const onAddFolder = (e) => {
    if (e.keyCode === 13 && e.target.value) {
      handleInsertNode(explorer.id, e.target.value, showInput.isFolder);
      setShowInput({ ...showInput, visible: false });
    }
  };

  if (explorer.isFolder) {
    return (
      <div className="folder-container">
        <div className="folder-item" onClick={() => setExpand(!expand)}>
          <div className="folder-name">
            📁 {explorer.name}
          </div>

          <div className="folder-buttons">
            <button onClick={(e) => handleNewFolder(e, true)}>Folder +</button>
            <button onClick={(e) => handleNewFolder(e, false)}>File +</button>
          </div>
        </div>

        {expand && (
          <div className="folder-children">
            {showInput.visible && (
              <div className="input-row">
                <span>{showInput.isFolder ? "📁" : "📝"}</span>
                <input
                  type="text"
                  onKeyDown={onAddFolder}
                  autoFocus
                  onBlur={() =>
                    setShowInput({ ...showInput, visible: false })
                  }
                />
              </div>
            )}

            {explorer.items.map((exp, index) => (
              <Folder
                handleInsertNode={handleInsertNode}
                key={index}
                explorer={exp}
              />
            ))}
          </div>
        )}
      </div>
    );
  } else {
    return (
      <div className="file-item">
        📄 {explorer.name}
      </div>
    );
  }
};

export default Folder;