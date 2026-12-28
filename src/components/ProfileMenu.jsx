import { useState } from "react";
import { useNavigate } from "react-router";
import { Avatar, Box, ButtonBase, Divider, ListItemIcon, Menu, MenuItem, Typography } from "@mui/material";
import { alpha } from "@mui/material/styles";
import PersonOutlined from "@mui/icons-material/PersonOutlined";
import SettingsOutlined from "@mui/icons-material/SettingsOutlined";
import LogoutOutlined from "@mui/icons-material/LogoutOutlined";

// Sample user for now. After the login API is ready, this comes from the server
const user = { name: "Ravi", role: "Community Mobiliser" };

const profileItems = [
    { label: "Profile", Icon: PersonOutlined },
    { label: "Settings", Icon: SettingsOutlined },
];

const itemStyle = { borderRadius: 1, py: 1, fontSize: '0.9rem' };

const ProfileMenu = () => {
    const navigate = useNavigate();

    // The menu opens below this element. null means the menu is closed
    const [anchor, setAnchor] = useState(null);

    const handleClose = () => {
        setAnchor(null);
    };

    const handleSignOut = () => {
        handleClose();
        navigate("/");
    };

    return (
        <>
            <ButtonBase
                aria-label="Open profile menu"
                aria-haspopup="true"
                onClick={(event) => setAnchor(event.currentTarget)}
                sx={{
                    gap: 1.5, p: 0.75, pl: { xs: 0.75, md: 2 }, borderRadius: 1.5, textAlign: 'left',
                    border: 1, borderColor: anchor ? 'primary.light' : 'divider', bgcolor: 'background.paper',
                    transition: 'border-color 0.2s', '&:hover': { borderColor: 'primary.light' },
                }}
            >
                <Box sx={{ display: { xs: 'none', md: 'block' } }}>
                    <Typography sx={{ fontSize: '0.9rem', fontWeight: 700, lineHeight: 1.3 }}>{user.name}</Typography>
                    <Typography sx={{ fontSize: '0.8rem', lineHeight: 1.3, color: 'text.secondary' }}>{user.role}</Typography>
                </Box>
                <Avatar sx={{ width: 38, height: 38, fontSize: '1rem', fontWeight: 700, bgcolor: 'primary.main', color: 'primary.contrastText' }}>
                    {user.name[0]}
                </Avatar>
            </ButtonBase>

            <Menu
                anchorEl={anchor}
                open={Boolean(anchor)}
                onClose={handleClose}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                transformOrigin={{ vertical: 'top', horizontal: 'right' }}
                slotProps={{
                    paper: { elevation: 3, sx: { mt: 1, width: 220, borderRadius: 1.5, border: 1, borderColor: 'divider' } },
                    list: { sx: { p: 1 } },
                }}
            >
                {profileItems.map((item) => (
                    <MenuItem key={item.label} onClick={handleClose} sx={itemStyle}>
                        <ListItemIcon><item.Icon fontSize="small" /></ListItemIcon>
                        {item.label}
                    </MenuItem>
                ))}

                <Divider />

                <MenuItem onClick={handleSignOut} sx={{
                    ...itemStyle, color: 'error.main',
                    bgcolor: (theme) => alpha(theme.palette.error.main, 0.08),
                    '&:hover': { bgcolor: (theme) => alpha(theme.palette.error.main, 0.16) },
                }}>
                    <ListItemIcon sx={{ color: 'inherit' }}><LogoutOutlined fontSize="small" /></ListItemIcon>
                    Sign out
                </MenuItem>
            </Menu>
        </>
    );
};

export default ProfileMenu;
