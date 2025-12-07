import { CheckboxProps, Typography } from '@mui/material';
import { Controller, FieldValues, UseControllerProps, UseFormReturn } from 'react-hook-form';
import Checkbox from '../Checkbox';

type CheckboxControllerProps = Omit<CheckboxProps, 'name'> &
  Omit<UseControllerProps<FieldValues>, 'control'> & {
    name: string;
    control: any;
    errors?: UseFormReturn<FieldValues>['formState']['errors'];
    defaultChecked?: boolean; // Add defaultChecked prop here
  };

const CheckboxController = ({ name, rules, control, defaultChecked = false, errors, ...otherProps }: CheckboxControllerProps) => {
  return (
    <Controller
      name={name}
      control={control}
      rules={rules}
      render={({ field: { onChange, value } }) => (
        <>
          <Checkbox onChange={(e) => onChange(e.target.checked)} defaultChecked={false} checked={value} {...otherProps} />
          {errors && errors[name] && <Typography color="error">{`${errors[name]?.message}`}</Typography>}
        </>
      )}
    />
  );
};

export default CheckboxController;
