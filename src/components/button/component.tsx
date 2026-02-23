import { CSSProperties, FC } from 'react';

interface ButtonProps {
    label: string;
    onClick: () => void;
}

export const BaseButton: FC<ButtonProps> = ({ label, onClick }) => {
    return <button onClick={onClick}>{label}</button>;
};

const buttonStyle: CSSProperties = {
    padding: '10px 20px',
    backgroundColor: '#4CAF50',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
};

export const StyledButton: FC<ButtonProps> = ({ label, onClick }) => {
    return (
        <button style={buttonStyle} onClick={onClick}>
            {label}
        </button>
    );
};

interface LogButtonProps extends Pick<ButtonProps, 'label'> {
    logMessage: string;
}

// export const LogButton: FC<LogButtonProps> = ({ label, logMessage }) => {
//     const handleClick = () => {
//         console.log(logMessage);
//     };

//     return <BaseButton label={label} onClick={handleClick} />;
// };

// export const StyledLogButton: FC<LogButtonProps> = ({ label, logMessage }) => {
//     const handleClick = () => {
//         console.log(logMessage);
//     };

//     return <StyledButton label={label} onClick={handleClick} />;
// };

const LogButtonHOC = <T extends ButtonProps>(
    WrappedButton: FC<T>,
): FC<LogButtonProps> => {
    return ({ logMessage, ...props }) => {
        const handleClick = () => {
            console.log(logMessage);
        };

        return <WrappedButton {...(props as T)} onClick={handleClick} />;
    };
};

export const LogButton = LogButtonHOC(BaseButton);
export const StyledLogButton = LogButtonHOC(StyledButton);
