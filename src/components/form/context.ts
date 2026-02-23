import React from 'react';
import { FormService } from '@services/form-service';

export const FormContext = React.createContext<FormService<any>>(
    new FormService<any>(),
);
