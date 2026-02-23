import { useFormService } from '@components/form';
import { FormInputRefType } from '@/types';
import React from 'react';
interface TextInputProps {
    field: string;
}
export const TextInput: React.FC<TextInputProps> = ({ field }) => {
    const [value, setValue] = React.useState('');
    const [error, setError] = React.useState('');
    const ref = React.useRef<FormInputRefType>(null);
    const formService = useFormService();
    const getValue = React.useCallback(() => {
        return value;
    }, [value]);

    React.useImperativeHandle(ref, () => ({
        getValue,
        setValue,
        setError,
    }));

    React.useEffect(() => {
        if (ref) formService.registerField(field, ref);
        return () => {
            formService.unregisterField(field);
        };
    }, [field, formService, ref]);

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setValue(event.target.value);
    };

    return (
        <div>
            {value}
            <input
                type="text"
                value={value}
                onChange={handleChange}
                placeholder={field}
            />
            <div style={{ color: 'red' }}>{error}</div>
        </div>
    );
};
