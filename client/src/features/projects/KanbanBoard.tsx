import { useEffect } from 'react';
import { DragDropContext, Droppable, type DropResult } from '@hello-pangea/dnd';
import { TaskCard } from './TaskCard';
import { useTaskStore } from '@/features/tasks/task.store';

interface Column {
    id: number;
    name: string;
    type: string;
}

interface KanbanBoardProps {
    projectId: number;
    columns: Column[];
}

export function KanbanBoard({ projectId, columns }: KanbanBoardProps) {
    const { tasks, fetchTasks, moveTask } = useTaskStore();

    useEffect(() => {
        fetchTasks(projectId);
    }, [projectId, fetchTasks]);

    const onDragEnd = (result: DropResult) => {
        const { destination, source, draggableId } = result;

        if (!destination) return;
        if (
            destination.droppableId === source.droppableId &&
            destination.index === source.index
        ) return;

        const newColumnId = Number(destination.droppableId);
        moveTask(Number(draggableId), newColumnId);
    };

    return (
        <DragDropContext onDragEnd={onDragEnd}>
            <div className="flex h-full gap-4 overflow-x-auto pb-4">
                {columns.map((column) => {
                    const columnTasks = tasks.filter(t => t.columnId === column.id);

                    return (
                        <div key={column.id} className="min-w-[280px] w-[280px] bg-gray-50/50 rounded-lg flex flex-col border border-dashed border-gray-200">
                            {/* Column Header */}
                            <div className="p-3 font-semibold text-sm flex justify-between items-center bg-gray-100/50 rounded-t-lg">
                                {column.name}
                                <span className="text-xs bg-gray-200 text-gray-600 px-2 py-0.5 rounded-full">
                                    {columnTasks.length}
                                </span>
                            </div>

                            {/* Droppable Area */}
                            <Droppable droppableId={column.id.toString()}>
                                {(provided, snapshot) => (
                                    <div
                                        {...provided.droppableProps}
                                        ref={provided.innerRef}
                                        className={`flex-1 p-2 transition-colors ${snapshot.isDraggingOver ? 'bg-blue-50/50' : ''}`}
                                    >
                                        {columnTasks.map((task, index) => (
                                            <TaskCard key={task.id} task={task} index={index} />
                                        ))}
                                        {provided.placeholder}
                                    </div>
                                )}
                            </Droppable>
                        </div>
                    );
                })}
            </div>
        </DragDropContext>
    );
}
