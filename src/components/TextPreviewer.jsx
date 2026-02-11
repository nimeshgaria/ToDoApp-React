/*import React, { useState } from 'react';

function TextPreviewer() {
    const [text, setText] = useState('');
    const [savedEntries, setSavedEntries] = useState([]);
    const [editText, setEditText] = useState('');
    const [editingIndex, setEditingIndex] = useState(null);


    const handleChange = (e) => {
        setText(e.target.value);
    };

    const handleAdd = () => {
      if (text.trim())
        {
          setSavedEntries([...savedEntries, text]);
          setText('');
    
        }  // Avoid empty entries
      
    };

    const handleDelete = (indexToDelete) => {
    setSavedEntries(savedEntries.filter((_, index) => index !== indexToDelete));
    
    };

    const handleEdit = (index) => {
      setEditingIndex(index);
      setEditText(savedEntries[index]);
    }

    const handleCancel = () => {
      setEditingIndex(null);
      setEditText('');
    };

  // NEW: Save edited item
    const handleSave =() =>{
      const newEntries = [...savedEntries];
      newEntries[editingIndex] = editText;
      setSavedEntries(newEntries);
      setEditingIndex(null); // exit edit mode
      setEditText('');  
    }


  return (
    <div>
      <h3>Write here:</h3>
      <textarea
        value = {text}
        onChange={handleChange}
        rows={10}
        cols={50}
        placeholder="Start typing..."
      /> <br/>
      <button onClick={handleAdd}>Add</button>
      <h3> Saved entries : </h3>
       <ul> 
        {savedEntries.map((entry,index)=> (
            <li key={index}>
            {editingIndex == index ? (
              <>
              <textarea value={editText} onChange={(e)=> setEditText(e.target.value)}/>
                <button onClick={handleSave} >Save</button> 
                <button onClick={handleCancel} >Cancel </button>
              </>
            ):(
              <>
                {entry}
                <button onClick={() => handleEdit(index)}>Edit</button>
                <button onClick={() => handleDelete(index)}>Delete</button>
              </>
            )}
            </li>  
         
          )
        )}
        </ul>
      </div>
  );
}

export default TextPreviewer;
*/