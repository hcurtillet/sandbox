import React from 'react';
import style from './style.module.css';

export function Rerender() {
    const [count, setCount] = React.useState(0);

    const handleClick = React.useCallback(() => {
        setCount(count + 1);
    }, [count]);

    return <Layout onClick={handleClick} count={count} />;
}

interface LayoutProps {
    onClick: () => void;
    count: number;
}

function Layout({ onClick, count }: LayoutProps) {
    console.log('Layout');
    return (
        <div className={style.container}>
            <Display count={count} />
            <Button onClick={onClick} />
        </div>
    );
}

interface ButtonProps {
    onClick: () => void;
}

function ButtonComponent({ onClick }: ButtonProps) {
    console.log('Button');
    return (
        <button className={style.countButton} onClick={onClick}>
            Click me
        </button>
    );
}

const Button = React.memo(
    ButtonComponent,
    (prev, next) => prev.onClick === next.onClick,
);

interface DisplayProps {
    count: number;
}

function Display({ count }: DisplayProps) {
    console.log('Display');
    return <div className={style.countDisplay}>{count}</div>;
}
