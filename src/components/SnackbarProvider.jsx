import { useCallback, useState } from "react";
import { Alert, Box, Snackbar } from "@mui/material";
import { keyframes } from "@mui/material/styles";
import { SnackbarContext } from "./useSnackbar";

// The line at the bottom gets shorter, to show the time left
const shrink = keyframes`
    from { transform: scaleX(1); }
    to { transform: scaleX(0); }
`;

// One snackbar for the whole app. main.jsx puts it around <App />
const SnackbarProvider = ({ children }) => {
    const [snack, setSnack] = useState({ id: 0, open: false, message: "", type: "success" });

    // A new id each time, so the time line starts again
    const showSnackbar = useCallback((message, type = "success") => {
        setSnack((old) => ({ id: old.id + 1, open: true, message, type }));
    }, []);

    const handleClose = (event, reason) => {
        // A click somewhere else on the page should not hide the message
        if (reason !== "clickaway") {
            setSnack((old) => ({ ...old, open: false }));
        }
    };

    return (
        <SnackbarContext.Provider value={showSnackbar}>
            {children}

            <Snackbar key={snack.id} open={snack.open} onClose={handleClose}
                anchorOrigin={{ vertical: "bottom", horizontal: "right" }}>
                <Alert variant="filled" severity={snack.type} onClose={handleClose}
                    sx={{
                        position: "relative", overflow: "hidden", alignItems: "center",
                        // A big radius makes the ends fully round
                        borderRadius: 6, px: 2.5, py: 0.5, fontWeight: 700, boxShadow: 4, maxWidth: { sm: 440 },
                        // The time stops while the mouse is on the message
                        "&:hover .time-line": { animationPlayState: "paused" },
                    }}>
                    {snack.message}
                    {/* When the line is finished, the message closes. An error stays longer */}
                    <Box className="time-line" onAnimationEnd={handleClose}
                        sx={{
                            position: "absolute", left: 0, right: 0, bottom: 0, height: 3,
                            bgcolor: "currentColor", opacity: 0.5, transformOrigin: "left",
                            animation: `${shrink} ${snack.type === "error" ? 7 : 4}s linear forwards`,
                        }} />
                </Alert>
            </Snackbar>
        </SnackbarContext.Provider>
    );
};

export default SnackbarProvider;
