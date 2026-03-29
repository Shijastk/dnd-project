import React, { useState } from 'react'
import { data, column } from "./data/data"
import Column from './components/Column'
import { DndContext } from '@dnd-kit/core'

const App = () => {
const [tasks, setTasks] = useState(data)

  const handleDragEnd = (event) => {
    const {active, over} = event
    if (!over) return
  
    const activeId = active.id
    const newStatus = over.id
    setTasks((prev) =>
      prev.map((task) => {
        if (task.id === activeId) {
          return {...task, status: newStatus}
        }
        return task
      })
    ) 
  }
    
  
  return (
    <div className="bg-gray-100 h-[100vh] grid grid-cols-3 gap-4 p-4">
      <DndContext onDragEnd={handleDragEnd}>
        {column.map((col) =>
          <Column key={col.id} column={col} task={tasks} />
        )}
      </DndContext>
    </div>
  )
}

export default App