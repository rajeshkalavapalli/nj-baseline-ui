import { Typography, Button, Box, TextField, InputAdornment, IconButton } from "@mui/material";
import logo from '../assets/navajeevanlogo.png'
import { alpha, darken, keyframes, lighten } from "@mui/material/styles";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import WorkOutlineOutlined from "@mui/icons-material/WorkOutlineOutlined";
import SchoolOutlined from "@mui/icons-material/SchoolOutlined";
import FavoriteBorder from "@mui/icons-material/FavoriteBorder";
import BadgeOutlined from "@mui/icons-material/BadgeOutlined";
import { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useNavigate } from "react-router";




const pillars = [
    { title: "Health", text: "Care for every family", icon: FavoriteBorder },
    { title: "Education", text: "Every child in school", icon: SchoolOutlined },
    { title: "Livelihood", text: "Better work and income", icon: WorkOutlineOutlined },
    { title: "Entitlement", text: "IDs and government schemes", icon: BadgeOutlined },
];

// Each card starts invisible and 16px lower, then moves up into its place
const slideUp = keyframes`
    from { opacity: 0; transform: translateY(16px); }
    to { opacity: 1; transform: translateY(0); }
`;
// validation 
const loginSchema = Yup.object({
        userName:Yup.string().trim().required("please enter valid username"),
        password:Yup.string().required("please enter valid password"),
    }) 

function Login() {

    const [viewPassword, setViewPassword] = useState(false)

    const navigate = useNavigate();


    const formik = useFormik({
        initialValues: {
            userName: "",
            password: "",
        },
        validationSchema:loginSchema,
        onSubmit: (values) => {
            navigate("/Dashboard")
        }
    })

    const handleViewPassword = () => {
        setViewPassword(!viewPassword)
    }

    


    return (
        <div>
            <div>
                <div>
                    <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, minHeight: '100vh' }}>
                        <Box sx={{
                            flex: { xs: 'none', md: 65 }, display: 'flex', flexDirection: 'column', p: { xs: 3, md: 6 },
                            color: 'primary.contrastText',
                            background: (theme) => `radial-gradient(circle at 100% 0%, ${alpha(theme.palette.primary.light, 0.75)}, transparent 55%),
                            radial-gradient(circle at 0% 100%, ${alpha(theme.palette.primary.main, 0.45)}, transparent 50%),
                            ${darken(theme.palette.primary.dark, 0.6)}`
                        }}>
                            {/* The logo image has empty space around it, so negative margins pull it to the edge */}
                            <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                <Box component="img" src={logo} alt="Navajeevan Organisation logo"
                                    sx={{ height: { xs: 90, md: 120 }, ml: { xs: -3, md: -4 }, mr: { xs: -1.5, md: -2 }, my: { xs: -1.5, md: -2 } }} />
                                <Box>
                                    <Typography variant="h6" sx={{ fontWeight: 700, lineHeight: 1.3, whiteSpace: 'nowrap', fontSize: { xs: '1.1rem', md: '1.25rem' } }}>
                                        Navajeevan Organisation
                                    </Typography>
                                    <Typography variant="body2" sx={{ textAlign: 'right', color: (theme) => alpha(theme.palette.primary.contrastText, 0.75) }}>
                                        The hope of new life
                                    </Typography>
                                </Box>
                            </Box>

                            <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', flex: 1, py: { xs: 3, md: 4 } }}>
                                <Typography variant="h3" sx={{ maxWidth: 720, fontWeight: 700, lineHeight: 1.15, letterSpacing: -1, fontSize: { xs: '1.75rem', md: '3rem' } }}>
                                    Improving{" "}
                                    <Box component="span" sx={{ color: (theme) => lighten(theme.palette.primary.light, 0.55) }}>
                                        livelihood, education and health
                                    </Box>{" "}
                                    among waste pickers in Nellore
                                </Typography>
                            </Box>

                            <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: { md: 1.5, lg: 2 } }}>
                                {pillars.map((pillar, index) => (
                                    <Box key={pillar.title} sx={{
                                        flex: 1, p: 2, borderRadius: 2, border: 1,
                                        borderColor: (theme) => alpha(theme.palette.primary.contrastText, 0.18),
                                        bgcolor: (theme) => alpha(theme.palette.primary.contrastText, 0.08),
                                        // index makes each card start a little after the one before it
                                        animation: `${slideUp} 0.5s ease-out ${index * 0.12}s both`,
                                        '@media (prefers-reduced-motion: reduce)': { animation: 'none' }
                                    }}>
                                        <pillar.icon sx={{ display: 'block', mb: 1, color: (theme) => lighten(theme.palette.primary.light, 0.55) }} />
                                        <Typography sx={{ fontWeight: 700 }}>{pillar.title}</Typography>
                                        <Typography variant="body2" sx={{ display: { xs: 'none', lg: 'block' }, color: (theme) => alpha(theme.palette.primary.contrastText, 0.75) }}>
                                            {pillar.text}
                                        </Typography>
                                    </Box>
                                ))}
                            </Box>
                        </Box>
                        <Box sx={{ flex: { xs: 1, md: 35 }, bgcolor: 'secondary.light', display: 'flex', flexDirection: 'column', justifyContent: { xs: 'flex-start', md: 'center' }, p: { xs: 3, md: 6 } }}>
                            <Typography variant="h5" sx={{ fontWeight: 700, color: 'text.primary' }} >
                                Welcome back
                            </Typography>

                            <Typography sx={{ color: 'text.secondary', mt: 2 }}>
                                Sign in to continue your work
                            </Typography>

                            <Box component="form"
                                onSubmit={formik.handleSubmit}
                                sx={{
                                    display: "flex",
                                    flexDirection: "column",
                                    gap: 2,
                                    mt: 3,

                                }}>
                                <TextField size="medium" label="user name"
                                    name="userName"
                                    value={formik.values.userName}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                    error={formik.touched.userName && Boolean(formik.errors.userName)}
                                    helperText={formik.touched.userName && formik.errors.userName}
                                >

                                </TextField>
                                <TextField size="medium" label="password"
                                    type={viewPassword ? "text" : "password"}
                                    name="password"
                                    value={formik.values.password}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                    error={formik.touched.password && Boolean(formik.errors.password)}
                                    helperText = {formik.touched.password && formik.errors.password}
                                    slotProps={{
                                        input: {
                                            endAdornment: (
                                                <InputAdornment position="end">
                                                    <IconButton edge='end' aria-label="show are hide password"
                                                        onClick={handleViewPassword}
                                                    >
                                                        {viewPassword ? <Visibility /> : <VisibilityOff />}
                                                    </IconButton>
                                                </InputAdornment>
                                            )
                                        }
                                    }}

                                >

                                </TextField>
                                <Box sx={{ mt: 3 }}>
                                    <Button variant="contained" fullWidth size="large" sx={{ mt: 1 }} type="submit">
                                        Sign in
                                    </Button>
                                </Box>
                            </Box>

                        </Box>
                    </Box>
                </div>
            </div>
        </div>
    )
}

export default Login;