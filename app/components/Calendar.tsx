import {Card} from "@mui/material";
import {useState} from "react";
import {Box} from "@mui/system";
import {differenceInDays, getDate, isSameMonth, startOfDay} from "date-fns";
import {CalendarDay} from "~/components/CalendarDay";
import {DayStatus} from "~/model/DayStatus";
import {theme} from "~/theme";

export default function Calendar({days, selectedMonth}: { days: Date[], selectedMonth: Date }) {
    const [daysOfWeek, setDaysOfWeek] = useState(['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday',
        'Sunday'].map((day) => day.slice(0, 3)));

    function calcDayStatus(day: Date): DayStatus {
        const diff = differenceInDays(startOfDay(day), startOfDay(selectedMonth))

        return diff < 0 ? DayStatus.Passed : diff == 0 ? DayStatus.Today : DayStatus.Future
    }

    return (
        <Card sx={{
            bgcolor: 'divider',
            border: 1,
            borderColor: 'divider',
            borderRadius: 5,
            overflow: 'hidden',
            fontSize: 'small',
        }}>
            <Box sx={{
                display: 'grid',
                gridTemplateColumns: 'repeat(7, minmax(0, 1fr))',
                bgcolor: theme.palette.lightenBackground.main,
                textAlign: 'center',
                alignItems: 'center',
                textTransform: 'uppercase',
                color: theme.palette.text.secondary,
                minHeight: 40
            }}>
                {daysOfWeek.map((day) =>
                    <Box key={day}>{day}</Box>
                )}
            </Box>
            <Box sx={{
                display: 'grid',
                gridTemplateColumns: 'repeat(7, minmax(0, 1fr))',
                gap: '1px',
                borderTop: 1,
                borderColor: 'divider',
            }}
            >
                {days.map((day, id) => (
                    <CalendarDay currentMonth={isSameMonth(day, selectedMonth)} key={id} day={getDate(day)} tasks={[]}
                                 status={calcDayStatus(day)}/>
                ))}
            </Box>

        </Card>
    )
}