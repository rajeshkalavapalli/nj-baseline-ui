import { useState, useEffect } from "react";
import {
    Box, Button, FormControl, InputAdornment, InputLabel, MenuItem, Select,
    TextField, Typography, Table, TableContainer, TableHead, TableBody, TableRow, TableCell, IconButton, Tooltip
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import RestartAltIcon from "@mui/icons-material/RestartAlt";
import FileDownloadOutlinedIcon from "@mui/icons-material/FileDownloadOutlined";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import DeleteOutlinedIcon from "@mui/icons-material/DeleteOutlined";
import { fetchAllVillages } from "./service";
import AddVillage from "./AddVillage";



const EditVillage = () => {
    const [filterBy, setFilterBy] = useState("all")
    const [search, setSearch] = useState("")
    const [status, setStatus] = useState("all")
    const [village, setVillage] = useState([])
    // Shown in the table when there are no rows
    const [message, setMessage] = useState("Loading villages...")

    const [selectedVillage,setSelectedVillage] =useState(null)
    const [formMode, setformMode] = useState('view')
    const [formOpen, setFormOpen] = useState(false)

    const handleView = (item)=>{
        setSelectedVillage(item)
        setformMode('view')
        setFormOpen(true)
    }

    const handleEdit = (item)=>{
        setSelectedVillage(item)
        setformMode('edit')
        setFormOpen(true)
    }



    // Runs when the page opens, and again when the form closes, so the list is fresh
    useEffect(() => {
        if (formOpen) return

        const getAllVillages = async () => {
            try {
                const villages = await fetchAllVillages();
                setVillage(villages.villages)
                setMessage("No villages added yet")
            } catch (error) {
                console.log("error fetch the villages", error.message)
                setMessage("Villages could not be loaded. Please try again.")
            }
        }
        getAllVillages();

    }, [formOpen])

    // The form takes the place of the list
    if (formOpen) {
        return <AddVillage mode={formMode} village={selectedVillage} onClose={() => setFormOpen(false)} />
    }

    return (
        <Box sx={(theme) => theme.list.card}>
            <Typography sx={(theme) => theme.list.title}>All villages</Typography>

            <Box sx={(theme) => theme.list.filters}>
                <FormControl>
                    <InputLabel id="filter-label">Filter by</InputLabel>
                    <Select labelId="filter-label" label="Filter by"
                        value={filterBy}
                        onChange={(event) => setFilterBy(event.target.value)}
                    >
                        <MenuItem value="all">All</MenuItem>
                        <MenuItem value="villageName">Village Name</MenuItem>
                        <MenuItem value="wardNo">Ward</MenuItem>
                        <MenuItem value="cluster">Cluster</MenuItem>
                    </Select>
                </FormControl>

                <TextField className="search" placeholder="Search villages..."
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    slotProps={{
                        htmlInput: { "aria-label": "Search villages" },
                        input: {
                            startAdornment: <InputAdornment position="start"><SearchIcon fontSize="small" /></InputAdornment>
                        }
                    }}
                />

                <FormControl>
                    <InputLabel id="status-label">Status</InputLabel>
                    <Select labelId="status-label" label="Status"
                        value={status}
                        onChange={(event) => setStatus(event.target.value)}
                    >
                        <MenuItem value="all">All</MenuItem>
                        <MenuItem value="active">Active</MenuItem>
                        <MenuItem value="inactive">Inactive</MenuItem>
                    </Select>
                </FormControl>

                <Button variant="outlined" startIcon={<RestartAltIcon />}>Reset</Button>
                <Button variant="contained" disableElevation startIcon={<FileDownloadOutlinedIcon />}>Download</Button>
            </Box>

            <TableContainer>
                <Table sx={(theme) => theme.list.table}>
                    <TableHead>
                        <TableRow>
                            <TableCell>Actions</TableCell>
                            <TableCell>Village Name</TableCell>
                            <TableCell>Municipality/City</TableCell>
                            <TableCell>Ward No</TableCell>
                            <TableCell>Cluster</TableCell>
                            <TableCell>State</TableCell>
                            <TableCell>District</TableCell>
                            <TableCell>Active</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {village.map((item) => (
                            <TableRow key={item.villageId} hover>
                                <TableCell sx={{ whiteSpace: "nowrap" }}>
                                    <Tooltip title="View">
                                        <IconButton size="small" aria-label="View village" onClick={() => handleView(item)}><VisibilityOutlinedIcon fontSize="small" /></IconButton>
                                    </Tooltip>
                                    <Tooltip title="Edit">
                                        <IconButton size="small" color="primary" aria-label="Edit village" onClick={() => handleEdit(item)}><EditOutlinedIcon fontSize="small" /></IconButton>
                                    </Tooltip>
                                    <Tooltip title="Delete">
                                        <IconButton size="small" color="error" aria-label="Delete village"><DeleteOutlinedIcon fontSize="small" /></IconButton>
                                    </Tooltip>
                                </TableCell>
                                <TableCell>{item.villageName}</TableCell>
                                <TableCell>{item.MunicipalityOrCity}</TableCell>
                                <TableCell>{item.wardNo}</TableCell>
                                <TableCell>{item.cluster}</TableCell>
                                <TableCell>{item.StateName}</TableCell>
                                <TableCell>{item.DistrictName}</TableCell>
                                <TableCell>{item.IsActive}</TableCell>
                            </TableRow>
                        ))}

                        {village.length === 0 && (
                            <TableRow>
                                <TableCell colSpan={8} align="center"><Box sx={{ py: 4, color: "text.secondary" }}>{message}</Box></TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </TableContainer>
        </Box>
    )
}

export default EditVillage;
