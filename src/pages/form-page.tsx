import { TextInput } from '@/components/text-input';
import { Form } from '@components/form';
import { FormService } from '@services/form-service';

type FormValues = {
    name: string;
    email: string;
    password: string;
};

const validate = (service: FormService<FormValues>) => {
    const values = service.getValues();
    if (!values.name) {
        service.setError('name', 'Name is required');
    }

    if (!values.email) {
        service.setError('email', 'Email is required');
    }

    if (!values.password) {
        service.setError('password', 'Password is required');
    }
};

export const FormPage = () => {
    return (
        <Form validate={validate}>
            <TextInput field="name" />
            <TextInput field="email" />
            <TextInput field="password" />
        </Form>
    );
};
