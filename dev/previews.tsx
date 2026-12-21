import {ComponentPreview, Previews} from "@react-buddy/ide-toolbox";
import {PaletteTree} from "./palette";
import {CalendarDay} from "~/components/CalendarDay";
import Calendar from "~/components/Calendar";

const ComponentPreviews = () => {
    return (
        <Previews palette={<PaletteTree/>}>
            <ComponentPreview path="/CalendarDay">
                <CalendarDay/>
            </ComponentPreview>
            <ComponentPreview path="/Calendar">
                <Calendar/>
            </ComponentPreview>
        </Previews>
    );
};

export default ComponentPreviews;