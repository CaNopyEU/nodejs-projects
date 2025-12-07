import { useState, useEffect } from 'react'

interface UseFormOptions<T> {
    initialValues: T
    validate?: (values: T) => Partial<Record<keyof T, string>>
    onSubmit: (values: T) => void
}

export const useForm = <T extends Record<string, any>>({
                                                    initialValues,
                                                    validate,
                                                    onSubmit
                                                }: UseFormOptions<T>) => {
    const [values, setValues] = useState<T>(initialValues)
    const [errors, setErrors] = useState<Partial<Record<keyof T, string>>>({})
    const [touched, setTouched] = useState<Partial<Record<keyof T, boolean>>>({})

    useEffect(() => {
        if (validate && Object.keys(touched).length > 0) {
            const validationErrors = validate(values)
            setErrors(validationErrors)
        }
    }, [values, validate, touched])

    const handleChange = (name: keyof T) => (
        e: React.ChangeEvent<HTMLInputElement>
    ) => {
        setValues(prev => ({ ...prev, [name]: e.target.value }))
    }

    const handleBlur = (name: keyof T) => () => {
        setTouched(prev => ({ ...prev, [name]: true }))
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        if (validate) {
            const validationErrors = validate(values)
            setErrors(validationErrors)
            if (Object.keys(validationErrors).length > 0) return
        }
        onSubmit(values)
    }

    const reset = () => {
        setValues(initialValues)
        setErrors({})
        setTouched({})
    }

    return {
        values,
        errors,
        touched,
        handleChange,
        handleBlur,
        handleSubmit,
        reset
    }
}