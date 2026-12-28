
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
  // Every field in the app starts small and full width
  MuiTextField: {
    defaultProps: { fullWidth: true, size: "small" },
  },
  MuiFormControl: {
    defaultProps: { fullWidth: true, size: "small" },
  },
},
  // Our own styles, the same for every form. Use: sx={(theme) => theme.form.card}
  form: {
    // The white box around the form
    card: {
      mt: 2.5, p: { xs: 2.5, sm: 4, md: 5 },
      bgcolor: "background.paper", border: 1, borderColor: "divider", borderRadius: 1.5,
    },
    // The fields. Phone: 1 column, tablet and laptop: 2 equal columns
    grid: {
      display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
      columnGap: { sm: 2.5, md: 4 }, rowGap: { xs: 2.5, md: 3.5 },
    },
    // The buttons at the bottom right. Phone: equal width
    actions: {
      display: "flex", justifyContent: "flex-end", gap: 1.5, mt: { xs: 3, md: 5 },
      "& button": { px: 3, flex: { xs: 1, sm: "none" } },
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
