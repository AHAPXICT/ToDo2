import type {Route} from "./+types/home";
import React, {useState} from "react";
import {eachDayOfInterval, endOfMonth, endOfWeek, format, startOfMonth, startOfWeek} from "date-fns";
import {Box} from "@mui/system";
import {Button, Divider, IconButton, Typography} from "@mui/material";
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import Calendar from "~/components/Calendar";
import {CustomSwitch} from "~/components/CustomSwitch";

export function meta({}: Route.MetaArgs) {
    return [
        {title: "New React Router App"},
        {name: "description", content: "Welcome to React Router!"},
    ];
}

export default function Home() {
    const [selectedMonth, setSelectedMonth] = useState(() => new Date());
    const [mode, setMode] = useState<string>('month')

    const calendarStart = startOfWeek(startOfMonth(selectedMonth), {
        weekStartsOn: 1,
    });

    const calendarEnd = endOfWeek(endOfMonth(selectedMonth), {
        weekStartsOn: 1,
    });

    const days = eachDayOfInterval({
        start: calendarStart,
        end: calendarEnd,
    });

    return (
        <Box sx={{width:'100%', p: 4}}>
            <Box sx={{display: 'flex', flexDirection: "column", pb: 2}}>
                <Typography variant="body2" sx={{textTransform: 'uppercase'}} color="textSecondary">Your
                    schedule</Typography>
                <Box sx={{display: 'flex', flexDirection: 'row', justifyContent: 'space-between'}}>
                    <Typography variant="h3">{format(selectedMonth, 'LLLL yyyy')}</Typography>
                    <Box sx={{
                        display: 'flex',
                        flexDirection: 'row',
                        justifyContent: 'space-evenly',
                        alignItems: 'center',
                        gap: 1
                    }}>
                        <Button variant={'contained'}>Today</Button>
                        <Box sx={{
                            border: '1px solid',
                            borderColor: 'divider',
                            display: 'flex',
                            flexDirection: 'row',
                            borderRadius: 1,
                            overflow: 'hidden'
                        }}>
                            <IconButton sx={{aspectRatio: '1/1', borderRadius: 0, p: 0.75}}><ArrowBackIosNewIcon/></IconButton>
                            <Divider flexItem orientation="vertical"/>
                            <IconButton sx={{aspectRatio: '1/1', borderRadius: 0, p: 0.75}}><ArrowForwardIosIcon/></IconButton>
                        </Box>
                        <CustomSwitch
                            valueState={mode}
                            onChange={setMode}
                            options={[{value: 'month', label: 'Month'}, {value: 'week', label: 'Week'}]}
                        />
                    </Box>
                </Box>
            </Box>
            <Calendar days={days} selectedMonth={selectedMonth}/>
        </Box>)
}


