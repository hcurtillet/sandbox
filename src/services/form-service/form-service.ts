import { FormInputRefType } from '@types';

export class FormService<T extends object = object> {
    private fields: {
        [K in keyof T]: React.RefObject<FormInputRefType<T[K]>>;
    } = {} as { [K in keyof T]: React.RefObject<FormInputRefType<T[K]>> };
    private _validate?: (service: FormService<T>) => void;

    constructor(validate?: (service: FormService<T>) => void) {
        this._validate = validate;
    }

    public registerField<K extends keyof T>(
        field: K,
        ref: React.RefObject<FormInputRefType<T[K]>>,
    ) {
        this.fields[field] = ref;
    }

    public unregisterField(field: string) {
        delete this.fields[field];
    }

    public execValidate() {
        this.clearAllErrors();
        this._validate?.(this);
    }

    public getValues(): T {
        return Object.keys(this.fields).reduce((acc, key) => {
            acc[key] = this.fields[key]?.current?.getValue();
            return acc;
        }, {} as T);
    }

    public setError<K extends keyof T>(field: K, error: string) {
        this.fields[field]?.current?.setError(error);
    }

    public setValue<K extends keyof T>(field: K, value: T[K]) {
        this.fields[field]?.current?.setValue(value);
    }

    public clearAllErrors() {
        Object.keys(this.fields).forEach(field => {
            this.fields[field]?.current?.setError(undefined);
        });
    }
}
