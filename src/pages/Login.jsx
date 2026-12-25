import { Typography, Button, Box, Divider, Container, TextField } from "@mui/material";
import logo from '../assets/navajeevanlogo.png'
import { alpha, darken, lighten } from "@mui/material/styles";

const pillars = ["Livelihood", "Education", "Health"];

function Login() {
    return (
        <div>
            <div>
                <div>
                    <Box sx={{ display: 'flex', minHeight:'100vh' }}>
                        <Box sx={{flex:65, display:'flex', flexDirection:'column', p:6,
                            color:'primary.contrastText',
                            background:(theme)=>`radial-gradient(circle at 100% 0%, ${alpha(theme.palette.primary.light, 0.75)}, transparent 55%),
                            radial-gradient(circle at 0% 100%, ${alpha(theme.palette.primary.main, 0.45)}, transparent 50%),
                            ${darken(theme.palette.primary.dark, 0.6)}`
                        }}>
                            {/* The logo image has empty space around it, so negative margins pull it to the edge */}
                            <Box component="img" src={logo} alt="Logo"
                                sx={{height:120, alignSelf:'flex-start', ml:-4, my:-2}} />

                            <Box sx={{display:'flex', flexDirection:'column', justifyContent:'center', flex:1, py:4}}>
                                <Typography variant="h3" sx={{maxWidth:720, fontWeight:700, lineHeight:1.15, letterSpacing:-1}}>
                                    Improving{" "}
                                    <Box component="span" sx={{color:(theme)=>lighten(theme.palette.primary.light, 0.55)}}>
                                        livelihood, education and health
                                    </Box>{" "}
                                    among waste pickers in Nellore
                                </Typography>
                                <Typography sx={{mt:2, color:(theme)=>alpha(theme.palette.primary.contrastText, 0.75)}}>
                                    Navajeevan Organisation
                                </Typography>
                            </Box>

                            <Box sx={{display:'flex', gap:2}}>
                                {pillars.map((pillar)=>(
                                    <Box key={pillar} sx={{flex:1, p:2, borderRadius:2, border:1,
                                        borderColor:(theme)=>alpha(theme.palette.primary.contrastText, 0.18),
                                        bgcolor:(theme)=>alpha(theme.palette.primary.contrastText, 0.08)
                                    }}>
                                        <Typography sx={{fontWeight:700}}>{pillar}</Typography>
                                    </Box>
                                ))}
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