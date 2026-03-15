import React, { useState} from 'react'
import './Todo.css'
import Button from './Button'

const Todo = () => {
    const [value, setValue] = useState("")
    const [todos, setTodos] = useState ([])
    const [mom, setMom] = useState(false)
    const [editIndex, setEditIndex] = useState (null)
    const [editText, setEditText] = useState("")

    console.log(todos)

    const addTodo = (e) => {
        e.preventDefault()
        if (!value.trim()) return
        setMom(true)
        setTodos([... todos, value])

        setValue("")
    }
    const editTodo = (index) => {
  setEditIndex(index)
  setEditText(todos[index])
}
    const updateTodo = (index) => {
  const updated = [...todos]
  updated[index] = editText
  setTodos(updated)
  setEditIndex(null)
  setEditText("")
 
}
 const deleteTodo = (index) => {
  const filteredTodos = todos.filter((ignore, i) => i !== index)
  setTodos(filteredTodos)

  if (filteredTodos.length === 0) {
    setMom(false)
  }
}

  return (
    <>
    <div className='general'>
        <main className="sub">
            <h1>Todo List</h1>
            <article className="top">
                <div className="top_One">
                    <input type="text" placeholder='Add your new todo' value={value} className='add_Text'
                    onChange={(e) => setValue(e.target.value)}
                    />
                    <Button onClick={addTodo} text="Add" className='add_btn'/>
                </div>
                <section className='cont'>
                    {
                        mom ? (
                    <ul>
                        {todos.map((item, index) =>(
                             <li key={index} className="todo_item">
                                
                          {editIndex === index ? (
                <>
              <input
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            className="edit_input"
          />

          <Button
            onClick={() => updateTodo(index)}
            text="Update"
            className="update_btn"
          />
        </>
      ) : (
        <>
          <span className="todo_text">{item}</span>

            <div className="todo_actions">
              <Button onClick={() => editTodo(index)} text="Edit"
               className="edit_btn"/>
             <Button onClick={() => deleteTodo(index)} text="Delete"
             className="delete_btn"/>
              </div>
        </>
      )} </li>
 ))}
 </ul>
 ) : <p>No Task yet</p>
 }
                </section>
            </article>
        </main>
    </div>
    </>
  )
}

export default Todo
