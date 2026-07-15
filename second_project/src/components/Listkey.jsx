import React from 'react'

const Listkey = () => {
    const 
    const handleDeleteItem = (item)=>{
        
    };
    const handleAdd = ()=>{
        if (inputvalue !==""){
            setSubjects([...subjects, inputValue]);
            serInputValue("");
        }
    }
  return (
    <div>
        <h1 className="text-center text-4x1 my-5">Subject Lists</h1>
        <div className="m-auto w-[450px] mb-3 gap-5 flex items-center justify-between">
            <input 
            type="text" 
            onChange={(e)=> setInputValue(e.target.value)} 
            className="border block px-3 w-full py-2 outline-none rounded 2x1" 
            placeholder="Enter Subject...."
            value={inputValue}
            />
            <button onClick={handleAdd} className="border px-2 rounded-2x1">Add</button>
        </div>
    </div>
  )
}

export default Listkey
