import React from 'react';
import { FormContext } from './context';
import { FormService } from '@/services/form-service';

interface FormContextProviderProps<T extends object>
    extends React.PropsWithChildren<{
        validate?: (service: FormService<T>) => void;
    }> {}

export const FormContextProvider = <T extends object>({
    children,
    validate,
}: FormContextProviderProps<T>) => {
    const formService = new FormService<T>(validate);

    return (
        <FormContext.Provider value={formService}>
            {children}
        </FormContext.Provider>
    );
};
