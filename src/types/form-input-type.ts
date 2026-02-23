import React from 'react';

export type FormInputRefType<T> = {
    getValue: () => string;
    setValue: React.Dispatch<React.SetStateAction<T>>;
    setError: React.Dispatch<React.SetStateAction<string>>;
};
