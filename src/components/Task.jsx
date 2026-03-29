import { useDraggable } from '@dnd-kit/core'
import React from 'react'

const Task = ({task}) => {
    const {setNodeRef,attributes,listeners ,transform } = useDraggable({
        id: task.id,
    })
        const style = {
            transform: transform ? `translate3d(${transform.x}px, ${transform.y}px, 0)` : undefined,
        }
  return (
    <div
     ref={setNodeRef}
        {...attributes}
        {...listeners}
        style={style}

     className="bg-white p-4 rounded shadow mb-4">
        <h3 className="text-lg font-bold">{task.title}</h3>
        <p className="text-gray-600">{task.description}</p>
    </div>
  )
}

export default Task