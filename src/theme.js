
import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "light",

    primary: {
      main: "#9D6381",
      light: "#B97D9C",
      dark: "#8A5572",
      contrastText: "#FFFFFF",
    },

    secondary: {
      main: "#EBE8EA",
      light: "#F6F4F5",
      dark: "#DBD8DA",
      contrastText: "#2D292B",
    },

    background: {
      default: "#FFFFFF",
      paper: "#FFFFFF",
    },

    text: {
      primary: "#2D292B",
      secondary: "#756C70",
    },
    success:{
        main:"#009342"
    },
    warning:{
        main:"#D38F00"
    },
    error: {
      main: "#C0453D",
    },

    divider: "#E5DBDF",
  },
  components: {
  MuiTextField: {
    defaultProps: { fullWidth: true },
  },
},
  shape: {
    borderRadius: 9,
  },
  text:{
    main:"#1F181C",
  },
  typography: {
  fontFamily: '"Plus Jakarta Sans", sans-serif',
  button: { textTransform: "none" },
},
});

export default theme;
