import { useState } from "react";
import { Box, ToggleButton, ToggleButtonGroup, Typography } from "@mui/material";
import AddVillage from "../components/village/AddVillage";
import EditVillage from "../components/village/EditVillage";

const Village = () => {
        const [village, setVillage] = useState("edit")

    return (

        <Box>
            {/* Title on the left, buttons on the right */}
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 1.5 }}>
                {village==="edit"?<Typography variant="h6" sx={{ fontWeight: 700 }}>View or edit village</Typography>:<Typography variant="h6" sx={{ fontWeight: 700 }}>Add a village</Typography>}
                <ToggleButtonGroup exclusive size="small" color="primary" value={village} onChange={(Event,newVillage)=>{if(newVillage)setVillage(newVillage)}}
                    sx={{ bgcolor: 'background.paper', width: { xs: '100%', sm: 'auto' }, '& button': { flex: { xs: 1, sm: 'none' } } }}>
                    <ToggleButton value="add" sx={{ px: 2, py: 0.5 }}>Add village</ToggleButton>
                    <ToggleButton value="edit" sx={{ px: 2, py: 0.5 }}>Edit village</ToggleButton>
                </ToggleButtonGroup>
            </Box>

             {village === "edit" ? <EditVillage/>:<AddVillage />} 
        </Box>
    )
}

export default Village;
