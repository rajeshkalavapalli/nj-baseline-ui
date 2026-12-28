import { Box, Button, FormControl, InputLabel, MenuItem, Select, TextField } from "@mui/material";
import useSnackbar from "../useSnackbar";
import { useState, useEffect } from "react";
import { fetchAllStates, fetchAlldistricts } from './service'

const AddVillage = () => {
    const showSnackbar = useSnackbar()

    const [state, setState] = useState([])
    const [selectState, setSelectState] = useState("");
    const [district, setDistrict] = useState([])
    const [selectedDistrict, setSelectedDistrict] = useState("")
    const [selectedCluster, setSelectedCluster] = useState("")
    const [selectedActive, setSelecetdActive] = useState("")


    const handleStateChange = (event) => {
        const selectedValue = event.target.value;

        setSelectState(selectedValue);
        setSelectedDistrict("");
        
    }

    const fetchStates = async () => {
        fetchAllStates();
    }

    const fetchDistricts = async () => {
        fetchAlldistricts();
    }

    useEffect(() => {
        const loadStates = async () => {
            try {
                const data = await fetchAllStates()
                setState(data.getAllStates)
            } catch (error) {
                console.log("error fetching the data", error.message)
            }
        }
        loadStates();
    }, [])

    useEffect(() => {
        const loadDistricts = async()=>{
            try{
                const districtData = await fetchAlldistricts()
                setDistrict(districtData.alldistricts)
            }catch(error){
                console.log("error in geteting districts ", error.message)
            }
        }
        loadDistricts();
    }, [])

    // The backend is not ready, so nothing is saved yet
    const handleCreate = () => {
        showSnackbar("Village not saved. The backend is not connected yet.", "error")
    }

    // Only the districts of the chosen state
    const stateDistricts = district.filter((item) => item.StateId === selectState)

    return (
        <Box sx={(theme) => theme.form.card}>
            <Box sx={(theme) => theme.form.grid}>
                <FormControl>
                    <InputLabel id="state-label">Please select state *</InputLabel>
                    <Select labelId="state-label" label="Please select state "
                        value={selectState}
                        onChange={handleStateChange}
                    >
                        {
                            state.map((item) => (
                                <MenuItem key={item.stateId} value={item.stateId}>
                                    {item.stateName}
                                </MenuItem>
                            ))
                        }
                    </Select>
                </FormControl>

                <FormControl>
                    <InputLabel id="district-label">Please select district * </InputLabel>
                    <Select labelId="district-label" label="Please select district"
                        value={selectedDistrict}
                        onChange={(event) => setSelectedDistrict(event.target.value)}
                    >
                        {stateDistricts.map((item)=>(
                            <MenuItem key={item.DistrictId} value={item.DistrictId}>
                            {item.DistrictName}
                            </MenuItem>
                        ))}
                    </Select>
                </FormControl>

                <TextField label="Municipality/City" />
                <TextField label="Ward Number" />
                <TextField label="Village Name" />

                <FormControl>
                    <InputLabel id="cluster-label">Please select cluster *</InputLabel>
                    <Select labelId="cluster-label" label="Please select cluster"
                        value={selectedCluster}
                        onChange={(event) => setSelectedCluster(event.target.value)}
                    >
                        <MenuItem value="1">Cluster 1</MenuItem>
                        <MenuItem value="2">Cluster 2</MenuItem>
                        <MenuItem value="3">Cluster 3</MenuItem>
                    </Select>
                </FormControl>


                <FormControl>
                    <InputLabel id="active-label">Is Active </InputLabel>
                    <Select labelId="active-label" label="Is Active"
                        value={selectedActive}
                        onChange={(event) => setSelecetdActive(event.target.value)}
                    >
                        <MenuItem value="Yes" >Yes</MenuItem>
                        <MenuItem value="No">No</MenuItem>
                    </Select>
                </FormControl>
            </Box>

            <Box sx={(theme) => theme.form.actions}>
                <Button variant="outlined">Cancel</Button>
                <Button variant="contained" disableElevation onClick={handleCreate}>Create</Button>
            </Box>
        </Box>
    )
}

export default AddVillage;
