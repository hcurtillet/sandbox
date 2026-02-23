import { useFormService } from '@components/form';
import React from 'react';

export const ValidateButton: React.FC = () => {
    const formService = useFormService();

    return <button onClick={() => formService.execValidate()}>Validate</button>;
};
