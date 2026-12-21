import "@mui/material"

declare module "@mui/material/styles" {
    interface Palette {
        lightenBackground: Pallete["primary"]
    }
    interface PaletteOptions {
        lightenBackground?: PalleteOptions["primary"]
    }
}