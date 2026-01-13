import { useState } from 'react';
import { Draggable } from '@hello-pangea/dnd';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import type { Task } from '@/features/tasks/task.store';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { TaskDetailsDialog } from '@/features/tasks/TaskDetailsDialog';

interface TaskCardProps {
    task: Task;
    index: number;
}

const priorityColors = {
    LOW: 'bg-green-100 text-green-800',
    MEDIUM: 'bg-blue-100 text-blue-800',
    HIGH: 'bg-red-100 text-red-800',
};

export function TaskCard({ task, index }: TaskCardProps) {
    const [open, setOpen] = useState(false);

    return (
        <>
            <Draggable draggableId={task.id.toString()} index={index}>
                {(provided) => (
                    <div
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        {...provided.dragHandleProps}
                        className="mb-3"
                        onClick={() => setOpen(true)}
                    >
                        <Card className="shadow-sm hover:shadow-md transition-all cursor-grab active:cursor-grabbing">
                            <CardHeader className="p-3 pb-0">
                                <div className="flex justify-between items-start">
                                    <span className={`text-[10px] px-2 py-0.5 rounded font-medium ${priorityColors[task.priority]}`}>
                                        {task.priority}
                                    </span>
                                </div>
                                <h4 className="text-sm font-medium mt-1 leading-tight">{task.title}</h4>
                            </CardHeader>
                            <CardContent className="p-3 pt-1 text-xs text-gray-500 line-clamp-2">
                                {task.description}
                            </CardContent>
                            <CardFooter className="p-3 pt-0 flex justify-between items-center">
                                <span className="text-[10px] text-gray-400">Task-{task.id}</span>
                                {task.assignee && (
                                    <Avatar className="w-5 h-5">
                                        <AvatarImage src={task.assignee.avatarUrl || ''} />
                                        <AvatarFallback className="text-[9px]">{task.assignee.name?.[0]}</AvatarFallback>
                                    </Avatar>
                                )}
                            </CardFooter>
                        </Card>
                    </div>
                )}
            </Draggable>
            <TaskDetailsDialog task={task} open={open} onOpenChange={setOpen} />
        </>
    );
}
