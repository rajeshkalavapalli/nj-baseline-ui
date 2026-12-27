import { Typography, Box,List,ListItemButton,ListItemIcon ,ListItemText } from "@mui/material";
import logo from '../assets/navajeevanlogo.png';
import { alpha, darken } from "@mui/material/styles";
import HomeOutlined from '@mui/icons-material/HomeOutlined'

const SideBar = () => {
    return (
            <Box sx={{
                width: 260, flexShrink: 0, color: 'primary.contrastText',
                background: (theme) => `radial-gradient(circle at 100% 0%, ${alpha(theme.palette.primary.light, 0.35)}, transparent 55%),
                radial-gradient(circle at 0% 100%, ${alpha(theme.palette.primary.main, 0.5)}, transparent 50%),
                ${darken(theme.palette.primary.dark, 0.6)}`
            }}>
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
                <Box>
                    <List>
                        <ListItemButton sx={{borderRadius:1, mx:1.5}}>
                            <ListItemIcon sx={{color:'inherit'}}>
                                <HomeOutlined />
                            </ListItemIcon>
                            <ListItemText primary="Home" />
                        </ListItemButton>
                    </List>
                </Box>
            </Box>
    )
}


export default SideBar;