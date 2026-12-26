import { createTheme } from "@mui/material/styles";
import {darken, lighten} from "@mui/material";


const lightenBackground =  "#fbfbf9"

export const theme = createTheme({
    colorSchemes: {
        dark: {
            palette: {
                primary: {
                    main: "#e66b58",
                }
            }
        }
    },
    palette: {
        primary: {
            main: "#e66b58",
        },
        lightenBackground: {
            main: lightenBackground,
            light: '#fcfcfa',
            dark: darken(lightenBackground, 0.2),
        },
        background: {
            default: "#f8f8f6",
            paper: "#ffffff",
        },
        text: {
            primary: "#252525",
            secondary: "#858585",
        },
        divider: "#e0dfda",
    },
    shape: {
        borderRadius: 8
    },
    typography: {
        button: {
            textTransform: "none",
        }
    }
});


