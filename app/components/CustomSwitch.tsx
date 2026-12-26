import {ToggleButton, ToggleButtonGroup} from "@mui/material";

type Option = { value: string; label: string};

type CustomSwitchProps = {
    valueState: string | null
    onChange: (newValue: string) => void
    options: Option[]
}

export function CustomSwitch({valueState, onChange, options}: CustomSwitchProps) {

    const handleChange = (e: React.MouseEvent<HTMLElement>, newValue: string | null) => {
        if (newValue !== null) {
            onChange(newValue);
        }
    }


    return (

        <ToggleButtonGroup sx={{
            display: 'flex', gap: 0, bgcolor: 'divider', p: 0.5,
        }} value={valueState} exclusive onChange={handleChange}>
            {options.map((o) => (<ToggleButton sx={{
                px: 1.5, py: 0.5,
                border: 'none',
                transition: 'background-color 100ms ease',
                '&.MuiToggleButtonGroup-grouped:not(:first-of-type), &.MuiToggleButtonGroup-grouped:not(:last-of-type)': {
                    borderRadius: 1,
                },
                '&:hover': {
                    color: 'text.primary',
                    bgcolor: 'transparent'
                },
                '&.Mui-selected, &.Mui-selected:hover': {
                    backgroundColor: 'background.default',
                },
            }} disableTouchRipple key={o.value} value={o.value}>{o.label}</ToggleButton>))}
        </ToggleButtonGroup>
    );
}