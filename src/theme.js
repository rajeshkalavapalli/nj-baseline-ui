
import { alpha, createTheme } from "@mui/material/styles";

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
  // Our own styles for every list page. Use: sx={(theme) => theme.list.card}
  list: {
    // The white box around the title, filters and table
    card: {
      mt: 2.5, overflow: "hidden", bgcolor: "background.paper",
      border: 1, borderColor: "divider", borderRadius: 2,
      boxShadow: (theme) => `0 8px 28px ${alpha(theme.palette.primary.dark, 0.08)}`,
    },
    title: { fontWeight: 700, px: { xs: 2, sm: 3 }, pt: { xs: 2, sm: 2.5 } },
    // Laptop: one line. Phone and tablet: the search box gets its own line on top
    filters: {
      display: "grid", alignItems: "center", gap: 1.5,
      gridTemplateColumns: { xs: "1fr 1fr", sm: "1fr 1fr auto auto", lg: "160px 1fr 140px auto auto" },
      px: { xs: 2, sm: 3 }, py: { xs: 2, sm: 2.5 },
      "& .search": { gridColumn: { xs: "1 / -1", lg: "auto" }, order: { xs: -1, lg: 0 } },
      "& > button": { height: 40, px: 2 },
    },
    table: {
      "& th, & td": { px: 1.5, borderColor: "divider" },
      "& th:first-of-type, & td:first-of-type": { pl: { xs: 2, sm: 3 } },
      "& th": { py: 1.25, whiteSpace: "nowrap", fontSize: 13, fontWeight: 600, color: "text.secondary", bgcolor: "secondary.light", borderTop: 1, borderTopColor: "divider" },
      "& td": { py: 1.5 },
      "& tbody tr:last-of-type td": { borderBottom: 0 },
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
