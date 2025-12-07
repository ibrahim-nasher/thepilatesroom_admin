import { Checkbox as MUICheckbox, CheckboxProps } from '@mui/material';

const label = { inputProps: { 'aria-label': 'Checkbox' } };

const Checkbox = (props: CheckboxProps) => {
  const { defaultChecked, ...otherProps } = props;
  // TODO: customize style
  return <MUICheckbox {...label} {...otherProps} defaultChecked={defaultChecked} />;
};

export default Checkbox;
