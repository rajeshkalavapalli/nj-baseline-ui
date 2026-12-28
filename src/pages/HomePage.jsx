import { useState } from "react";
import { Box, IconButton } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { Outlet } from "react-router";
import SideBar from "../components/Sider";
import ProfileMenu from "../components/ProfileMenu";

const Homepage = () => {
    // Only for phones and tablets: is the sidebar open?
    const [menuOpen, setMenuOpen] = useState(false)

    return (
        <div>
            <Box sx={{ display: "flex",minHeight:"100vh" }}>
                <SideBar open={menuOpen} onClose={() => setMenuOpen(false)} />
                <Box sx={{ flex: 1, minWidth: 0, bgcolor: 'secondary.light' }}>
                    {/* The top bar stays in place when the page scrolls */}
                    <Box sx={{
                        position: 'sticky', top: 0, zIndex: 1, display: 'flex', alignItems: 'center',
                        px: { xs: 2, md: 4 }, py: 1.5, bgcolor: 'secondary.light',
                    }}>
                        <IconButton aria-label="Open menu" onClick={() => setMenuOpen(true)}
                            sx={{ display: { md: 'none' }, ml: -1, color: 'text.primary' }}>
                            <MenuIcon />
                        </IconButton>
                        {/* ml: 'auto' pushes the profile to the right */}
                        <Box sx={{ ml: 'auto' }}>
                            <ProfileMenu />
                        </Box>
                    </Box>

                    {/* The open page shows here */}
                    <Box sx={{ px: { xs: 2, md: 4 }, pt: 1, pb: 4 }}>
                        <Outlet />
                    </Box>
                </Box>
            </Box>

        </div>
    )
}

export default Homepage;