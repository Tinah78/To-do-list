import React, { useState, useRef, useEffect } from 'react';
import TodoItems from './TodoItems'; // Correct import name for the component

const Todo = () => {
  // State to hold the list of todo items
  const [todoList, setTodoList] = useState(() => {
    // Load saved tasks from localStorage when the app starts
    // Uses a functional update to useState for initial load
    try {
      const saved = localStorage.getItem('todos');
      return saved ? JSON.parse(saved) : [];
    } catch (error) {
      console.error("Error parsing localStorage 'todos':", error);
      return []; // Return empty array if there's an error
    }
  });

  // Ref for the input field to get its current value
  const inputRef = useRef();

  // useEffect to save tasks to localStorage whenever todoList changes
  useEffect(() => {
    try {
      localStorage.setItem('todos', JSON.stringify(todoList));
    } catch (error) {
      console.error("Error saving to localStorage:", error);
    }
  }, [todoList]); // Dependency array: run effect whenever todoList changes

  // Function to add a new todo item
  const add = () => {
    const inputText = inputRef.current.value.trim();
    if (inputText === "") {
      // Optional: Add a subtle visual cue that input is required
      inputRef.current.focus();
      return;
    }

    const newTodo = {
      id: Date.now(), // Unique ID for the todo item
      text: inputText,
      isComplete: false, // Default status is incomplete
    };

    setTodoList((prev) => [...prev, newTodo]); // Add new todo to the list
    inputRef.current.value = ""; // Clear the input field
  };

  // Function to toggle the completion status of a todo item
  const toggleComplete = (id) => {
    setTodoList((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, isComplete: !todo.isComplete } : todo
      )
    );
  };

  // Function to delete a todo item
  const deleteTodo = (id) => {
    setTodoList((prev) => prev.filter((todo) => todo.id !== id));
  };

  // Filter tasks into active and completed categories
  const activeTasks = todoList.filter((todo) => !todo.isComplete);
  const completedTasks = todoList.filter((todo) => todo.isComplete);

  // Optional: Console log for debugging state changes
  useEffect(() => {
    console.log("Current Todo List:", todoList);
  }, [todoList]);

  return (
    <div className='bg-white place-self-center w-11/12 max-w-md flex flex-col p-7 min-h-[550px] rounded-xl shadow-lg'>
      {/* Header Section */}
      <div className='flex items-center mt-7 gap-2'>
        <img className='w-8' src="https://placehold.co/32x32/FF7F50/FFFFFF?text=TODO" alt="Todo Icon" />
        <h1 className='text-3xl font-semibold text-gray-800'>To-Do List</h1>
      </div>

      {/* Input Field and Add Button */}
      <div className='flex items-center my-7 bg-gray-100 rounded-full border border-gray-300'>
        <input
          ref={inputRef}
          className='bg-transparent border-0 outline-none flex-1 h-14 pl-6 pr-2 placeholder:text-slate-500 text-gray-800'
          type="text"
          placeholder='Add your task'
          onKeyDown={(e) => e.key === 'Enter' && add()}
        />
        <button
          onClick={add}
          className='border-none rounded-full bg-orange-600 w-32 h-14 text-white text-lg font-medium cursor-pointer hover:bg-orange-700 transition-colors duration-200'
        >
          ADD +
        </button>
      </div>

      {/* Active Tasks Section */}
      {activeTasks.length > 0 && (
        <div className='mb-6'>
          <h2 className='text-xl font-semibold mb-3 text-gray-700'>Tasks</h2>
          {activeTasks.map((item) => (
            <TodoItems
              key={item.id}
              id={item.id}
              text={item.text}
              isComplete={item.isComplete}
              toggleComplete={toggleComplete} // Pass the correct function name
              deleteTodo={deleteTodo}
            />
          ))}
        </div>
      )}

      {/* Completed Tasks Section */}
      {completedTasks.length > 0 && (
        <div className='mt-6 border-t pt-4 border-gray-200'>
          <h2 className='text-xl font-semibold text-green-700 mb-3'>Completed</h2>
          {completedTasks.map((item) => (
            <TodoItems
              key={item.id}
              id={item.id}
              text={item.text}
              isComplete={item.isComplete}
              toggleComplete={toggleComplete} // Pass the correct function name
              deleteTodo={deleteTodo}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Todo;
