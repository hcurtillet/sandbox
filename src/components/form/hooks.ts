import React from 'react';
import { FormContext } from './context';
import { FormService } from '@services/form-service';
export const useFormService = <T extends object>() => {
    const formService = React.useContext(FormContext);

    if (!formService) {
        throw new Error(
            'useFormService must be used within a FormServiceContext.Provider',
        );
    }
    return formService as FormService<T>;
};
