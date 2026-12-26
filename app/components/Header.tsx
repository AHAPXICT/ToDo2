import {AppBar, Avatar, Typography} from "@mui/material";
import {theme} from "~/theme";

export function Header() {
    return (
        <AppBar position='static' sx={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            p: 2,
            bgcolor: theme.palette.lightenBackground.light,
            color: theme.palette.text.primary,
            backgroundImage: `none`,
            boxShadow: 'none',
            border: '1px solid',
            borderColor: 'divider'
        }}>
            <Typography>Вставьте название сайта</Typography>
            <Avatar/>
        </AppBar>
    );
}