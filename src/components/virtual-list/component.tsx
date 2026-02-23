import { memo, useMemo, useRef, useState } from 'react';

const LIST_SIZE = 10000;
const DISPLAYED_ITEMS = 20;

const ITEM_HEIGHT = 100;

const items = new Array(LIST_SIZE)
    .fill(null)
    .map((_, index) => `Item ${index + 1}`);

const useVirtualList = () => {
    const [startIndex, setStartIndex] = useState(0);
    const scrollTrigger = useRef<string>('');
    const endIndex = useMemo(() => startIndex + DISPLAYED_ITEMS, [startIndex]);

    const visibleItems = useMemo(() => {
        return items.slice(startIndex, endIndex);
    }, [startIndex, endIndex]);

    const handleScroll = (scrollTop: number, itemHeight: number) => {
        // we generate a unique id to avoid multiple setState during the scroll event
        const id = Math.random().toString(36);
        scrollTrigger.current = id;
        setStartIndex(prev => {
            const newStartIndex = Math.max(
                prev + Math.floor(scrollTop / itemHeight) - DISPLAYED_ITEMS / 2,
                0,
            );
            if (scrollTrigger.current === id) {
                return newStartIndex;
            }
            return prev;
        });
    };

    return {
        visibleItems,
        handleScroll,
    };
};

export const VirtualList = () => {
    const { visibleItems, handleScroll } = useVirtualList();

    const onScroll = (e: React.UIEvent<HTMLDivElement>) => {
        const scrollTop = e.currentTarget.scrollTop;
        console.log('scrollTop', scrollTop);
        handleScroll(scrollTop, ITEM_HEIGHT);
    };

    console.log('visibleItems', visibleItems.length);
    console.log('lastVisibleItem', visibleItems[visibleItems.length - 1]);

    return (
        <div
            style={{
                height: '300px',
                overflowY: 'auto',
                border: '1px solid black',
            }}
            onScroll={onScroll}>
            <div style={{ height: `${ITEM_HEIGHT}px`, position: 'relative' }}>
                <div
                    style={{ position: 'absolute', top: 0, left: 0, right: 0 }}>
                    {visibleItems.map((item, index) => (
                        <div key={index} style={{ height: `${ITEM_HEIGHT}px` }}>
                            <Item item={item} />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

interface ItemProps {
    item: string;
}

const Item = memo(({ item }: ItemProps) => {
    console.log('rendering item', item);
    return (
        <div
            style={{
                border: '1px solid #ccc',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                height: '100%',
            }}>
            {item}
        </div>
    );
});
