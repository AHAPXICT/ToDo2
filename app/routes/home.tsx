import type {Route} from "./+types/home";
import Calendar from "~/components/Calendar";
import {useState} from "react";
import {eachDayOfInterval, endOfMonth, endOfWeek, startOfMonth, startOfWeek} from "date-fns";
import {ThemeSwitcher} from "~/components/ThemeSwitcher";

export function meta({}: Route.MetaArgs) {
    return [
        {title: "New React Router App"},
        {name: "description", content: "Welcome to React Router!"},
    ];
}

export default function Home() {
    const [selectedMonth, setSelectedMonth] = useState(() => new Date());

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
        <>
            <ThemeSwitcher />
            <Calendar days={days} selectedMonth={selectedMonth} />
        </>)
}


