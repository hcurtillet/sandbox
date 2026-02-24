import {
    ChangeEvent,
    createContext,
    FC,
    useCallback,
    useContext,
    useState,
} from 'react';
import { DisplayAstro, DatePicker } from './components';
import { Todo } from './types';
import { useMyHook } from './hooks';

export const Astro: FC = () => {
    // logique
    const { date, todoList, handleDateChange, handleAddTask, handleCheckTask } =
        useMyHook();

    const handleCheckTaskCustom = (id: number) => {
        console.log('Custom checking task:', id);
    };

    //render
    return (
        <>
            <TodoListContext.Provider value={{ onCheck: handleCheckTask }}>
                <div>
                    {date !== undefined ? (
                        <div>
                            <span>
                                The selected Date is {date.toDateString()}
                            </span>
                            <DisplayAstro date={date} />
                        </div>
                    ) : (
                        <div>Please select a date</div>
                    )}
                    <DatePicker handleChange={handleDateChange} />
                    <TodoList todos={todoList} />
                    <input
                        type="text"
                        placeholder="Add a new task"
                        onKeyDown={e => {
                            if (e.key === 'Enter') {
                                handleAddTask(e.currentTarget.value);
                                e.currentTarget.value = '';
                            }
                        }}
                    />
                </div>
            </TodoListContext.Provider>
            <TodoListContext.Provider
                value={{ onCheck: handleCheckTaskCustom }}>
                <div>
                    {date !== undefined ? (
                        <div>
                            <span>
                                The selected Date is {date.toDateString()}
                            </span>
                            <DisplayAstro date={date} />
                        </div>
                    ) : (
                        <div>Please select a date</div>
                    )}
                    <DatePicker handleChange={handleDateChange} />
                    <TodoList todos={todoList} />
                    <input
                        type="text"
                        placeholder="Add a new task"
                        onKeyDown={e => {
                            if (e.key === 'Enter') {
                                handleAddTask(e.currentTarget.value);
                                e.currentTarget.value = '';
                            }
                        }}
                    />
                </div>
            </TodoListContext.Provider>
        </>
    );
};

interface TodoListProps {
    todos: Todo[];
}

const TodoList: FC<TodoListProps> = ({ todos }) => {
    return (
        <div>
            {todos.map(task => (
                <TodoItem key={task.id} {...task} />
            ))}
        </div>
    );
};

interface TodoItemProps extends Todo {}

const TodoItem: FC<TodoItemProps> = ({ id, description, completed }) => {
    const { onCheck } = useTodoList();
    const handleCheck = () => {
        onCheck(id);
    };
    return (
        <div
            style={{
                display: 'flex',
                alignItems: 'center',
                marginBottom: '0.5rem',
            }}>
            <span>{description}</span>
            <input type="checkbox" checked={completed} onChange={handleCheck} />
        </div>
    );
};

type TodoListContextType = {
    onCheck: (id: number) => void;
};

const TodoListContext = createContext<TodoListContextType>({
    onCheck: (id: number) => {
        console.log('Checking task:', id);
    },
});

const useTodoList = () => {
    const context = useContext(TodoListContext);
    if (!context) {
        throw new Error('useTodoList must be used within a TodoListProvider');
    }
    return context;
};
