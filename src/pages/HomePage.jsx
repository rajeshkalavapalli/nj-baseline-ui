import { Box, Typography } from "@mui/material";
import SideBar from "../components/Sider";

const Homepage = () => {
    return (
        <div>
            <Box sx={{ display: "flex",minHeight:"100vh" }}>
                    <SideBar />
                <Box sx={{ flex: 1, p: 4, bgcolor: 'secondary.light' }}>
                    <Typography>
                        content
                    </Typography>
                </Box>
            </Box>

        </div>
    )
}

export default Homepage;