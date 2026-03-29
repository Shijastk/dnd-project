import React from 'react'
import Task from './Task'
import { useDroppable } from '@dnd-kit/core'

const Column = ({task , column}) => {
    const { setNodeRef }=  useDroppable({
        id: column.title,
    })
  return (
    <div className="bg-gray-200 p-4 rounded" ref={setNodeRef}>
        <h2 className="text-lg font-bold mb-4">{column.title}</h2>
        {task.filter(t => t.status === column.title).map((t) =>
            <Task key={t.id} task={t}/>
        )}
    </div>
  )
}

export default Column