import { Box, Button, FormControl, FormHelperText, InputLabel, MenuItem, Select, TextField, Typography } from "@mui/material";
import useSnackbar from "../useSnackbar";
import { useState, useEffect } from "react";
import { fetchAllStates, fetchAlldistricts, AddNewVillage, updateVillage } from './service'
import { useFormik } from "formik";
import * as Yup from "yup";

// One form for three jobs. mode: "add", "view" or "edit"
const AddVillage = ({ mode = "add", village, onClose }) => {
    const isView = mode === "view"
    const isEdit = mode === "edit"
    const showSnackbar = useSnackbar()

    const [state, setState] = useState([])
    const [district, setDistrict] = useState([])
    const [selectedActive, setSelecetdActive] = useState("")

    const villageSchema = Yup.object({
        VillageName: Yup.string().required("please enter village name"),
        cluster: Yup.string().required("please select cluster"),
        stateName: Yup.string().required("please select state"),
        DistrictName: Yup.string().required("please select District")
    })

    const handleStateChange = (event) => {
        // Save the new state and clear the old district together
        formik.setValues({ ...formik.values, stateName: event.target.value, DistrictName: "" })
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
        const loadDistricts = async () => {
            try {
                const districtData = await fetchAlldistricts()
                setDistrict(districtData.alldistricts)
            } catch (error) {
                console.log("error in geteting districts ", error.message)
            }
        }
        loadDistricts();
    }, [])

    const formik = useFormik({
        initialValues: {
            // View and edit start with the village's values, add starts empty
            stateName: village?.stateId || "",
            DistrictName: village?.DistrictId || "",
            municipalityOrCity: village?.MunicipalityOrCity || "",
            WardNo: village?.wardNo || "",
            VillageName: village?.villageName || "",
            cluster: village?.cluster || "",
            isActive: village?.IsActive || ""
        },
        validationSchema: villageSchema,
        onSubmit: async (values) => {
            try {
                if (isEdit) {
                    const data = await updateVillage(village.villageId, values)
                    showSnackbar(data.message)
                    onClose()
                } else {
                    const data = await AddNewVillage(values)
                    showSnackbar(data.message)
                    formik.resetForm()
                }
            } catch (error) {
                showSnackbar(error.response?.data?.message || "Village not saved", "error")
            }
        }
    })

    // Only the districts of the chosen state
    const stateDistricts = district.filter((item) => item.StateId === formik.values.stateName)

    return (
        <Box sx={(theme) => theme.form.card}>
            {mode !== "add" && (
                <Typography sx={{ fontWeight: 700, mb: 2.5 }}>{isView ? "Village details" : "Edit village details"}</Typography>
            )}

            <Box sx={(theme) => theme.form.grid}>
                <FormControl disabled={isView} error={formik.touched.stateName && Boolean(formik.errors.stateName)}>
                    <InputLabel id="state-label">Please select state *</InputLabel>
                    <Select labelId="state-label" label="Please select state "
                        name="stateName"
                        value={state.length ? formik.values.stateName : ""}
                        onChange={handleStateChange}
                        onBlur={formik.handleBlur}
                    >
                        {
                            state.map((item) => (
                                <MenuItem key={item.stateId} value={item.stateId}>
                                    {item.stateName}
                                </MenuItem>
                            ))
                        }
                    </Select>
                    {formik.touched.stateName && formik.errors.stateName && <FormHelperText>{formik.errors.stateName}</FormHelperText>}
                </FormControl>

                <FormControl disabled={isView} error={formik.touched.DistrictName && Boolean(formik.errors.DistrictName)}>
                    <InputLabel id="district-label">Please select district * </InputLabel>
                    <Select labelId="district-label" label="Please select district"
                        name="DistrictName"
                        value={stateDistricts.length ? formik.values.DistrictName : ""}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                    >
                        {stateDistricts.map((item) => (
                            <MenuItem key={item.DistrictId} value={item.DistrictId}>
                                {item.DistrictName}
                            </MenuItem>
                        ))}
                    </Select>
                    {formik.touched.DistrictName && formik.errors.DistrictName && <FormHelperText>{formik.errors.DistrictName}</FormHelperText>}
                </FormControl>

                <TextField label="Municipality/City" 
                name="municipalityOrCity"
                disabled={isView}
                value={formik.values.municipalityOrCity}
                onChange={formik.handleChange}
                />
                <TextField label="Ward Number" 
                name="WardNo"
                disabled={isView}
                value={formik.values.WardNo}
                onChange={formik.handleChange}
                />
                <TextField label="Village Name *"
                    name="VillageName"
                    disabled={isView}
                    value={formik.values.VillageName}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={formik.touched.VillageName && Boolean(formik.errors.VillageName)}
                    helperText={formik.touched.VillageName && formik.errors.VillageName}
                />

                <FormControl disabled={isView} error={formik.touched.cluster && Boolean(formik.errors.cluster)}>
                    <InputLabel id="cluster-label">Please select cluster *</InputLabel>
                    <Select labelId="cluster-label" label="Please select cluster"
                        name="cluster"
                        value={formik.values.cluster}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                    >
                        <MenuItem value="1">Cluster 1</MenuItem>
                        <MenuItem value="2">Cluster 2</MenuItem>
                        <MenuItem value="3">Cluster 3</MenuItem>
                    </Select>
                    {formik.touched.cluster && formik.errors.cluster && <FormHelperText>{formik.errors.cluster}</FormHelperText>}
                </FormControl>


                <FormControl disabled={isView}>
                    <InputLabel id="active-label">Is Active </InputLabel>
                    <Select labelId="active-label" label="Is Active"
                        name="isActive"
                        value={formik.values.isActive}
                        onChange={formik.handleChange}
                    >
                        <MenuItem value="Yes" >Yes</MenuItem>
                        <MenuItem value="No">No</MenuItem>
                    </Select>
                </FormControl>
            </Box>

            <Box sx={(theme) => theme.form.actions}>
                {isView ? (
                    <Button variant="outlined" onClick={onClose}>Close</Button>
                ) : (
                    <>
                        <Button variant="outlined" onClick={isEdit ? onClose : () => formik.resetForm()}>Cancel</Button>
                        <Button variant="contained" disableElevation onClick={formik.handleSubmit}>{isEdit ? "Update" : "Create"}</Button>
                    </>
                )}
            </Box>
        </Box>
    )
}

export default AddVillage;
