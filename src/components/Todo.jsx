import { useState } from "react";

function Todo() {
    const [text, setText] = useState("");
    const [list, setList] = useState([]);
    const [editIndex, setEditIndex] = useState(null);
    const [editValue, setEditValue] = useState("");

    const handleText = (e) => setText(e.target.value);

    const addToList = () => {
        if (text.trim()) {
            setList([...list, text]);
            setText("");
        }
    };

    const deleteFromList = (indexDelete) => {
        setList(list.filter((_, index) => index !== indexDelete));
        if (editIndex === indexDelete) {
            setEditIndex(null);
            setEditValue("");
        }
    };

    const clearAll = () => {
        setList([]);
        setEditIndex(null);
        setEditValue("");
    };

    const handleEdit = (index) => {
        setEditIndex(index);
        setEditValue(list[index]);
    };

    const handleEditChange = (e) => setEditValue(e.target.value);

    const handleEditSave = (index) => {
        if (editValue.trim()) {
            const newList = [...list];
            newList[index] = editValue;
            setList(newList);
            setEditIndex(null);
            setEditValue("");
        }
    };

    const handleEditCancel = () => {
        setEditIndex(null);
        setEditValue("");
    };

    return (
        <div className="min-h-screen w-full flex items-center justify-center" style={{background: "linear-gradient(180deg, #6ee7b7 0%, #3b82f6 100%)"}}>
            <div className="bg-white p-8 rounded-lg shadow-2xl w-full max-w-md flex flex-col items-center">
                <h2 className="text-3xl font-bold text-gray-900 mb-6 text-left w-full">Todo App</h2>
                <div className="flex w-full mb-4 gap-2">
                   
                    <input
                        className="flex-1 border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-400 text-gray-700 text-lg"
                        type="text"
                        placeholder="Add your new todo"
                        value={text}
                        onChange={handleText}
                        onKeyDown={e => { if (e.key === 'Enter') addToList(); }}
                    />
                    <button
                        className="bg-purple-500 hover:bg-purple-600 text-white rounded px-4 py-2 text-2xl font-bold flex items-center justify-center"
                        onClick={addToList}
                        aria-label="Add todo"
                    >
                        +
                    </button>
                </div>
                <div className="w-full flex flex-col gap-3 mb-4">
                    {list.map((value, index) => (
                        <div key={index} className="flex items-center bg-gray-100 rounded px-4 py-2 text-lg justify-between">
                            {editIndex === index ? (
                                <>
                                    <input
                                        className="flex-1 border border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-purple-400 text-gray-700 text-lg mr-2"
                                        type="text"
                                        value={editValue}
                                        onChange={handleEditChange}
                                        onKeyDown={e => { if (e.key === 'Enter') handleEditSave(index); }}
                                        autoFocus
                                    />
                                    <button
                                        className="ml-2 bg-green-500 hover:bg-green-600 text-white rounded px-3 py-1 font-semibold"
                                        onClick={() => handleEditSave(index)}
                                    >
                                        Save
                                    </button>
                                    <button
                                        className="ml-2 bg-red-500 hover:bg-red-600 text-white rounded px-3 py-1 font-semibold"
                                        onClick={handleEditCancel}
                                    >
                                        Cancel
                                    </button>
                                </>
                            ) : (
                                <>
                                    <span className="text-gray-800 break-all flex-1">{value}</span>
                                    <button
                                        className="ml-2 bg-yellow-400 hover:bg-yellow-500 text-white rounded p-2 flex items-center justify-center"
                                        onClick={() => handleEdit(index)}
                                        aria-label="Edit todo"
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487a2.1 2.1 0 1 1 2.97 2.97L7.5 19.789l-4 1 1-4 12.362-12.302z" />
                                        </svg>
                                    </button>
                                    <button
                                        className="ml-2 bg-red-500 hover:bg-red-600 text-white rounded p-2 flex items-center justify-center"
                                        onClick={() => deleteFromList(index)}
                                        aria-label="Delete todo"
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                                        </svg>
                                    </button>
                                </>
                            )}
                        </div>
                    ))}
                </div>
                <div className="w-full flex items-center justify-between mt-2">
                    <span className="text-gray-700 text-base">You have {list.length} pending task{list.length !== 1 ? 's' : ''}</span>
                    <button
                        className="bg-purple-500 hover:bg-purple-600 text-white rounded px-4 py-2 font-semibold"
                        onClick={clearAll}
                        disabled={list.length === 0}
                    >
                        Clear All
                    </button>
                </div>
            </div>
        </div>
    );
}


export default Todo;