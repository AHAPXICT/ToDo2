import {FormControlLabel, Radio, RadioGroup, useColorScheme} from "@mui/material";
import {Box} from "@mui/system";

export function ThemeSwitcher() {

    const {mode, setMode} = useColorScheme()
    if (!mode) return null

    return (
        <Box>
            <RadioGroup value={mode} onChange={(e) => setMode(e.target.value as 'system' | 'light' | 'dark')}>
                <FormControlLabel control={<Radio/>} value='system' label='System'/>
                <FormControlLabel control={<Radio/>} value='light' label='Light'/>
                <FormControlLabel control={<Radio/>} value='dark' label='Dark'/>
            </RadioGroup>
        </Box>
    );
}