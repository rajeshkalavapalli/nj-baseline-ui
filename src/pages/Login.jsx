import { Typography, Button, Box, Divider, Container, TextField } from "@mui/material";
import logo from '../assets/navajeevanlogo.png'
import { alpha } from "@mui/material/styles";

function Login() {
    return (
        <div>
            <div>
                <div>
                    <Box sx={{ display: 'flex', minHeight:'100vh' }}>
                        <Box sx={{flex:65, display:'flex', flexDirection:'column', p:6,
                            background:(theme)=>`radial-gradient(circle at 100% 0%, ${alpha(theme.palette.primary.main, 0.35)}, transparent 55%),
                            radial-gradient(circle at 0% 100%, ${alpha(theme.palette.primary.main, 0.18)}, transparent 45%)`
                        }}>
                            <Box>
                                <img src={logo} alt="Logo" height={100} />
                            </Box>
                            <Box sx={{color:"text.primary", display:'flex', 
                            flexDirection:'column', justifyContent:'center', flex:1}} >
                                <Typography variant="h3" sx={{maxWidth:720, fontWeight:700, lineHeight:1.2}}>
                                    Improving{" "}
                                    <Box component="span" sx={{color:'primary.dark'}}>
                                        livelihood, education and health
                                    </Box>{" "}
                                    among waste pickers in Nellore
                                </Typography>
                                <Typography sx={{color:'text.secondary', mt:2}}>
                                    Navajeevan Organisation
                                </Typography>
                            </Box>
                        </Box>
                        <Box sx={{flex:35, bgcolor:'secondary.light'}}>
                            <Typography>
                                Sign in
                            </Typography>
                            <Box sx={{ display:"flex", justifyContent:'center',
                                 flexDirection:"column", 
                                 alignItems:'center'}}>
                                <TextField label="user name">

                                </TextField>
                                <TextField label="password">

                                </TextField>
                            </Box>
                            <Box>
                                <Button variant="contained">
                                    Sign in
                                </Button>
                            </Box>
                        </Box>
                    </Box>
                </div>
            </div>
        </div>
    )
}

export default Login;