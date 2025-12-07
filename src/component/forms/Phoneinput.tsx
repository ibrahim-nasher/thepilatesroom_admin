'use client';
 
import ReactPhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css';
import './style.css';
import { useEffect, useState } from 'react';
 
/*
    phone_number: {
        phone_country_code: {
            id: 'EG', // required: EG, SA, etc
            dial_code: res?.dial_code // required: '966', '20'
        },
        value: '966595966994', // required: value: dial code then the number > 201156720635, 966595966994
        phone_number: '595966994', without dial_code
    },
*/
 
type PhoneInput = {
    phone_country_code: {
        id: string;
        name?: string;
        dial_code: string;
    };
    phone_number: string;
    value: string;
};
 
type PhoneInputProps = {
    value?: PhoneInput;
    onChange?: any;
    disabled?: boolean;
    label?: string;
};
 
const PhoneInput = ({ value, onChange = () => null, disabled, label, ...otherProps }: PhoneInputProps) => {
    const [localValue, setLocalValue] = useState<any>();
    useEffect(() => {
        setTimeout(() => {
            setLocalValue(value?.value);
        }, 1);
    }, [value]);
 
    return (
        <ReactPhoneInput
            country={value?.phone_country_code?.id?.toLowerCase() || 'sa'}
            placeholder="Enter phone number"
            enableSearch
            disabled={disabled}
            containerStyle={{ height: '56px', borderRadius: '8px', marginTop: '8px' }}
            inputStyle={{ height: '56px', width: '100%', borderRadius: '8px' }}
            countryCodeEditable={false}
            // disableCountryGuess
            value={localValue}
            onChange={(value, country: any) => {
                setLocalValue(value);
                onChange({
                    value: value,
                    phone_country_code: {
                        id: country.countryCode.toUpperCase(),
                        name: `${country.countryCode.toUpperCase()} ${country.dialCode}`,
                        dial_code: `${country.dialCode}`,
                    },
                    phone_number: value.slice(country.dialCode.length),
                });
            }}
            {...otherProps}
        />
    );
};
 
export default PhoneInput;