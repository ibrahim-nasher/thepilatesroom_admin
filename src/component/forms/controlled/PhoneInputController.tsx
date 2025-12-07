'use client';
 
import { Controller, FieldValues, UseControllerProps, UseFormReturn } from 'react-hook-form';
import { Box, Text } from '@/wrappers';
import PhoneInput from '../Phoneinput';
import * as yup from 'yup';
 
type PhoneInputControllerProps = Omit<UseControllerProps<FieldValues>, 'control'> & {
    name: string;
    label: string;
    control: any;
    errors?: UseFormReturn<FieldValues>['formState']['errors'] | any;
};
 
const PhoneInputController = ({ name, rules, control, errors, label, ...otherProps }: PhoneInputControllerProps) => {
    return (
        <Controller
            name={name}
            control={control}
            rules={rules}
            render={({ field, fieldState: { error } }) => (
                <Box column fullWidth>
                    <Text variant="caption" sx={{ float: 'left' }}>
                        {label}
                    </Text>
                    <PhoneInput {...field} {...otherProps} />
                    {errors && errors[name] && errors[name]?.value?.message ? (
                        <Box column fullWidth mt={'8px'} gap={'4px'}>
                            <Text color="error">
                                {errors[name]?.value?.message}
                            </Text>
                        </Box>
                    ):
                    errors && errors[name]?.phone_country_code?.dial_code?.message ? (
                        <Box column fullWidth mt={'8px'} gap={'4px'}>
                            <Text color="error">
                                {errors[name]?.phone_country_code?.dial_code?.message}
                            </Text>
                        </Box>
                    ):
                    errors && errors[name] && errors[name]?.phone_number?.message && (
                        <Box column fullWidth mt={'8px'} gap={'4px'}>
                            <Text color="error">
                                {errors[name]?.phone_number?.message}
                            </Text>
                        </Box>
                    )}
                </Box>
            )}
        />
    );
};
 
export default PhoneInputController;
 
export const phoneNumberSchema = yup.object().shape({
    phone_country_code: yup.object().shape({
        id: yup.string(),
        name: yup.string(),
        dial_code: yup.string(),
    }),
    phone_number: yup.string().required('Phone Number is required').max(11, 'Phone Number must be at most 11 digits'),
    value: yup.string().required('Phone Number is required'),
});