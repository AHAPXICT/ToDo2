import {Button, Drawer} from "@mui/material";
import {theme} from "~/theme";

export function SideBarMenu() {
    return (
        <Drawer variant="permanent" sx={{
            '& .MuiDrawer-paper': {
                position: 'relative',
                p: 1,
                boxShadow: 'none',
                border: '0 1px 0 0 solid',
                borderColor: 'divider',
                bgcolor: theme.palette.lightenBackground.light,
            }
        }}>
            <Button variant='contained'> Add Task</Button>
        </Drawer>
    );
}