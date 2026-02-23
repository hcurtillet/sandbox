import React from 'react';
import { FormService } from '@services/form-service';
import { FormContextProvider } from './provider';
import { ValidateButton } from './validate-button';

interface ComponentProps<T extends object = object>
    extends React.PropsWithChildren<{
        validate?: (service: FormService<T>) => void;
    }> {}

export const Form = <T extends object>({
    children,
    validate,
}: ComponentProps<T>) => {
    return (
        <FormContextProvider validate={validate}>
            {children}
            <ValidateButton />
        </FormContextProvider>
    );
};
