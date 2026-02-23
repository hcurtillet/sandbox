import { useCallback, useMemo, useState, memo } from 'react';
import { IList, Item } from './types';

const defaultList: Item[] = [
    { id: 1, name: 'Item 1' },
    { id: 2, name: 'Item 2' },
    { id: 3, name: 'Item 3' },
];

export function ListMemo() {
    const [list, setList] = useState(defaultList);

    const handleClick = useCallback(() => {
        setList(prev => {
            return prev.map(item => {
                return {
                    ...item,
                    name: `Item ${item.id}`,
                };
            });
        });
    }, []);

    const handleAddItem = useCallback(() => {
        setList(prev => {
            return [
                ...prev,
                {
                    id: prev.length + 1,
                    name: `Item ${prev.length + 1}`,
                },
            ];
        });
    }, []);

    const stringifyList = JSON.stringify(list);

    const unstringifyList = useMemo(() => {
        console.log('Unstringify List');
        return JSON.parse(stringifyList) as Item[];
    }, [stringifyList]);

    return (
        <div>
            <h1>List Memo</h1>
            <WithMemo list={unstringifyList} />
            <WithoutMemo list={list} />
            <button onClick={handleClick}>Reset List</button>
            <button onClick={handleAddItem}>Add Item</button>
        </div>
    );
}

const WithMemo = memo(function ({ list }: IList) {
    console.log('With Memo');
    return (
        <div>
            <h1>With Memo</h1>
            {list.map(item => (
                <div key={item.id}>{item.name}</div>
            ))}
        </div>
    );
});

const WithoutMemo = memo(function ({ list }: IList) {
    console.log('Without Memo');
    return (
        <div>
            <h1>Without Memo</h1>
            {list.map(item => (
                <div key={item.id}>{item.name}</div>
            ))}
        </div>
    );
});
