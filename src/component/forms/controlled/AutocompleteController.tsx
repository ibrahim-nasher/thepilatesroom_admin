import { Text } from '@/wrappers';
import { Autocomplete, TextField } from '@mui/material';
import React, { useMemo } from 'react';
import { Controller, FieldValues, UseFormReturn } from 'react-hook-form';

interface AutocompleteFormFieldProps<T extends FieldValues> {
    name: string;
    label: string;
    multiple?: boolean
    options: {
        id: any; label: string; value?: string | number
    }[];
    control: any;
    placeholder?: string;
    handleOptions?: Function;
    errors?: UseFormReturn<FieldValues>['formState']['errors'];
}
function debounce(func: (nextValue: string) => void, timeout = 300) {
    let timer: NodeJS.Timeout | undefined;
    return (nextValue: string) => {
        clearTimeout(timer!);
        timer = setTimeout(() => {
            func(nextValue);
        }, timeout);
    };
}

const AutocompleteController = <T extends FieldValues>({
    name,
    label,
    errors,
    options,
    handleOptions = () => null,
    control,
    placeholder,
    multiple = false,
}: AutocompleteFormFieldProps<T>) => {
    const debouncedSearchHandler = useMemo(() => debounce((nextValue) => handleOptions(nextValue), 1000), [handleOptions]);
    return (
        <Controller
            name={name}
            control={control}
            render={({ field }) => (
                <Autocomplete
                    options={options}
                    multiple={multiple}
                    getOptionLabel={(option) => option.label}
                    value={options.find((option) => option?.id === field?.value) || null}
                    onChange={(_e: any, newValue: any) => field.onChange(newValue?.id || null)}
                    renderInput={(params: { inputProps: any; }) => (
                        <>
                            <Text variant="caption" className='formLabel' sx={{ float: 'left', mb: '8px' }}>
                                {label}
                            </Text>
                            <TextField
                                onChange={(e) => debouncedSearchHandler(e.target.value)}
                                {...params}
                                placeholder={placeholder}
                                className="formInput"
                                variant="outlined"
                                inputProps={{
                                    ...params.inputProps,
                                    autoComplete: 'off', // disable browser's autocomplete
                                }}
                            />
                            {errors && errors[name] && <Text color="error">{`${errors[name]?.message}`}</Text>}
                        </>
                    )}
                />
            )}
        />
    );
};

export default AutocompleteController;
