import { ChangeEvent, FC, memo } from 'react';

interface DatePickerProps {
    handleChange: (event: ChangeEvent<HTMLInputElement>) => void;
}

export const DatePicker: FC<DatePickerProps> = memo(({ handleChange }) => {
    console.log('Rendering DatePicker');
    return <input type={'date'} onChange={handleChange} />;
});
