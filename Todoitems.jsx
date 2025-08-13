import React from 'react';

const TodoItems = ({ text, id, isComplete, deleteTodo, toggleComplete }) => { // Changed 'toggle' to 'toggleComplete'
  return (
    <div className='flex items-center my-3 gap-2 p-2 rounded-lg hover:bg-gray-50 transition-colors duration-150'>
      {/* Complete Toggle Area */}
      <div
        onClick={() => toggleComplete(id)} // Used 'toggleComplete' here
        className='flex flex-1 items-center cursor-pointer'
      >
        {/* Conditional rendering for tick/not_tick icons */}
        <img
          src={isComplete ? "https://placehold.co/28x28/34D399/FFFFFF?text=✓" : "https://placehold.co/28x28/FFCC00/FFFFFF?text=O"}
          alt={isComplete ? "Checked" : "Unchecked"}
          className='w-7 min-w-[28px] object-contain'
        />
        <p
          className={`text-slate-700 ml-4 text-[17px] flex-1 break-words ${
            isComplete ? 'line-through text-slate-500' : '' // Added text-slate-500 for subtle color change
          }`}
        >
          {text}
        </p>
      </div>

      {/* Delete Button */}
      <img
        onClick={() => deleteTodo(id)}
        src="https://placehold.co/14x14/FF4500/FFFFFF?text=X"
        alt="Delete"
        className='w-3.5 min-w-[14px] cursor-pointer opacity-70 hover:opacity-100 transition-opacity duration-150'
      />
    </div>
  );
};

export default TodoItems;