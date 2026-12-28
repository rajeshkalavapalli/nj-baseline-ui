import { createContext, useContext } from "react";

export const SnackbarContext = createContext(null);

// Use it in any page:
//   const showSnackbar = useSnackbar();
//   showSnackbar("Village created");              green
//   showSnackbar("Village not created", "error"); red
const useSnackbar = () => useContext(SnackbarContext);

export default useSnackbar;
