import { Todo } from '@/components/astro/types';
import { useState, useCallback, ChangeEvent } from 'react';

export const useMyHook = () => {
    const [date, setDate] = useState<Date>();
    const [todoList, setTodoList] = useState<Todo[]>([]);

    const handleDateChange = useCallback(
        (event: ChangeEvent<HTMLInputElement>) => {
            const newDate = new Date(event.target.value);
            setDate(newDate);
        },
        [],
    );

    const handleAddTask = useCallback((description: string) => {
        console.log('Adding task:', description);
        const newTask: Todo = {
            id: Date.now(),
            description,
            completed: false,
        };
        setTodoList(prev => [...prev, newTask]);
    }, []);

    const handleCheckTask = useCallback((id: number) => {
        setTodoList(prev =>
            prev.map(task => {
                if (task.id !== id) {
                    return task;
                }
                return {
                    ...task,
                    completed: !task.completed,
                };
            }),
        );
    }, []);

    return {
        date,
        todoList,
        setTodoList,
        handleDateChange,
        handleAddTask,
        handleCheckTask,
    };
};

export const useMyHookWithDelete = () => {
    const {
        date,
        todoList,
        handleDateChange,
        handleAddTask,
        handleCheckTask,
        setTodoList,
    } = useMyHook();

    const handleDeleteTask = useCallback((id: number) => {
        setTodoList(prev => prev.filter(task => task.id !== id));
    }, []);

    return {
        date,
        todoList,
        handleDateChange,
        handleAddTask,
        handleCheckTask,
        handleDeleteTask,
    };
};
