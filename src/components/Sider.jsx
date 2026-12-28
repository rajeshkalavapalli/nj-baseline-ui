import { Typography, Box, Drawer, useMediaQuery, List, ListItemButton, ListItemIcon, ListItemText, Collapse } from "@mui/material";
import logo from '../assets/navajeevanlogo.png';
import { alpha, darken } from "@mui/material/styles";
import DashboardOutlined from '@mui/icons-material/DashboardOutlined'
import AssignmentOutlined from '@mui/icons-material/AssignmentOutlined'
import CalendarMonthOutlined from '@mui/icons-material/CalendarMonthOutlined'
import MedicalServicesOutlined from '@mui/icons-material/MedicalServicesOutlined'
import DirectionsCarOutlined from '@mui/icons-material/DirectionsCarOutlined'
import SchoolOutlined from '@mui/icons-material/SchoolOutlined'
import AssessmentOutlined from '@mui/icons-material/AssessmentOutlined'
import HistoryOutlined from '@mui/icons-material/HistoryOutlined'
import AdminPanelSettingsOutlined from '@mui/icons-material/AdminPanelSettingsOutlined'
import HolidayVillageOutlined from '@mui/icons-material/HolidayVillageOutlined'
import GroupOutlined from '@mui/icons-material/GroupOutlined'
import ExpandMore from '@mui/icons-material/ExpandMore'
import ExpandLess from '@mui/icons-material/ExpandLess'
import { Fragment, useState } from "react";
import { useNavigate } from "react-router";
const menuItems = [
    { label: "Dashboard", Icon: DashboardOutlined , path:"/Dashboard"},
    { label: "Baseline Survey", Icon: AssignmentOutlined , path:"/Survey"},
    { label: "Health", Icon: MedicalServicesOutlined ,path:"/MedicalCamps"},
    { label: "Education", Icon: DirectionsCarOutlined,path:"/Education" },
    { label: "Livelihood", Icon: SchoolOutlined ,path:"/LearningCenter"},
    { label: "Entitlements", Icon: SchoolOutlined ,path:"/LearningCenter"},
    { label: "Action Plan", Icon: CalendarMonthOutlined,path:"/MonthlyPlan" },
    { label: "Reports", Icon: AssessmentOutlined,path:"/Reports" },
    { label: "Audit Trail", Icon: HistoryOutlined,path:"/AuditTrail" },
    {
        label: "Admin", Icon: AdminPanelSettingsOutlined, children: [
            { label: "Village", Icon: HolidayVillageOutlined ,path:"/Village"},
            { label: "Users", Icon: GroupOutlined,path:"/Users" },
        ],
    },
]

const menuIcons = [

]

// Used by the main rows and the sub rows
const rowStyle = {
    borderRadius: 1, mx: 1.5, mb: 0.25, py: 0.75, pl: 2.75,
    color: (theme) => alpha(theme.palette.primary.contrastText, 0.75),
    '&:hover': {
        bgcolor: (theme) => alpha(theme.palette.primary.contrastText, 0.12),
        color: 'primary.contrastText',
    },
}

// open and onClose are only for phones and tablets. On a laptop the sidebar always shows
const SideBar = ({ open, onClose }) => {
    const navigate = useNavigate()
    const isLaptop = useMediaQuery((theme) => theme.breakpoints.up('md'))

    const [adminOpen, setAdminOpen] = useState(false)

    // Only an item with children (Admin) opens and closes
    const handleClick = (item) => {
        if (item.children) {
            setAdminOpen(!adminOpen)
        } else {
            navigate(item.path)
            onClose()
        }
    }

    return (
        // permanent: always there, beside the page. temporary: slides in over the page
        <Drawer
            variant={isLaptop ? 'permanent' : 'temporary'}
            open={isLaptop || open}
            onClose={onClose}
            sx={{ width: { md: 260 }, flexShrink: 0 }}
            slotProps={{ paper: { sx: {
                width: 260, border: 0, color: 'primary.contrastText',
                background: (theme) => `radial-gradient(circle at 100% 0%, ${alpha(theme.palette.primary.light, 0.35)}, transparent 55%),
                    radial-gradient(circle at 0% 100%, ${alpha(theme.palette.primary.main, 0.5)}, transparent 50%),
                    ${darken(theme.palette.primary.dark, 0.6)}`
            } } }}
        >
            <Box sx={{ display: 'flex', alignItems: 'center', p: 2.5 }}>
                <Box component="img" src={logo} alt="Navajeevan Organisation logo"
                    sx={{ height: 84, ml: -3, mr: -1.5, my: -1 }} />
                <Box>
                    <Typography variant="h6" sx={{ fontWeight: 700, lineHeight: 1.25, fontSize: '1.05rem' }}>
                        Navajeevan Organisation
                    </Typography>
                    <Typography variant="body2" sx={{ mt: 0.5, fontSize: '0.8rem', color: (theme) => alpha(theme.palette.primary.contrastText, 0.75) }}>
                        The hope of new life
                    </Typography>
                </Box>
            </Box>
            {/* Only the menu scrolls, and only when the screen is too short */}
            <Box sx={{
                flex: 1, minHeight: 0, overflowY: 'auto', scrollbarWidth: 'thin',
                scrollbarColor: (theme) => `${alpha(theme.palette.primary.contrastText, 0.25)} transparent`,
            }}>
                <List>
                    {menuItems.map((item) => (
                        <Fragment key={item.label}>
                            <ListItemButton onClick={() => handleClick(item)} sx={rowStyle}>
                                <ListItemIcon sx={{ color: 'inherit', minWidth: 50 }}>
                                    <item.Icon sx={{ fontSize: 22 }} />
                                </ListItemIcon>
                                <ListItemText primary={item.label} sx={{ '& .MuiTypography-root': { fontSize: '0.95rem' } }} />
                                {item.children && (adminOpen ? <ExpandLess /> : <ExpandMore />)}
                            </ListItemButton>

                            {/* The sub rows: only for an item with children */}
                            {item.children && (
                                <Collapse in={adminOpen}>
                                    {item.children.map((child) => (
                                        <ListItemButton key={child.label} onClick={() => handleClick(child)} sx={{ ...rowStyle, pl: 9 }}>
                                            <ListItemIcon sx={{ color: 'inherit', minWidth: 32 }}>
                                                <child.Icon sx={{ fontSize: 20 }} />
                                            </ListItemIcon>
                                            <ListItemText primary={child.label} sx={{ '& .MuiTypography-root': { fontSize: '0.9rem' } }} />
                                        </ListItemButton>
                                    ))}
                                </Collapse>
                            )}
                        </Fragment>
                    ))}
                </List>
            </Box>
        </Drawer>
    )
}


export default SideBar;