import {Chip, IconButton, Typography} from "@mui/material";
import {Box, Stack} from "@mui/system";
import type {Task} from "~/model/Task";
import {DayStatus} from "~/model/DayStatus";
import AddIcon from '@mui/icons-material/Add';
import {useState} from "react";

export function CalendarDay({status, currentMonth, tasks, day}: {
    status: DayStatus,
    currentMonth: boolean,
    tasks: Task[],
    day: number
}) {

    return (
        <Box sx={{
            display: 'flex',
            minHeight: 140,
            opacity: currentMonth ? 1 : 0.7,
            flexDirection: 'column',
            bgcolor: 'background.paper',
            alignItems: 'flex-start',
            pt: 1, pr: 2, pl: 2, pb: 2,
            '& .add-button': {opacity: 0, transition: 'opacity 0.2s' },
            '&:hover .add-button': {opacity: 1},
        }}>
            <Box sx={{
                display: 'flex',
                flexDirection: 'row',
                flex: 1,
                justifyContent: 'space-between',
                alignItems: 'center',
                width: '100%'
            }}>
                {status === DayStatus.Today ?
                    <Chip sx={{
                        bgcolor: 'primary.main', color: 'primary.contrastText', '& .MuiChip-label': {px: 0},
                        width: 'auto',
                        aspectRatio: '1 / 1',
                    }}
                          label={day.toString()}/> :
                    <Typography sx={{fontSize: 'inherit'}}>{day.toString()}</Typography>}
                <IconButton className='add-button' sx={{p: 1}}>
                    <AddIcon sx={{fontSize: 'large'}}/>
                </IconButton>
            </Box>


            <Stack sx={{flex: 4}} direction="column">
                {tasks.slice(0, 3).map((task) => (
                    <Chip key={task.id} label={task.task}/>
                ))}
            </Stack>
        </Box>
    );
}