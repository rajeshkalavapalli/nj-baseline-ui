import axios from "axios";


export const fetchAllStates = async()=>{
    try{
        const allStates = "http://localhost:5000/api/states"
        const response = await fetch(allStates)
        const data = await response.json();
        console.log("dddddddd",data)
        return data
    }catch(error){
        console.log("error fetching the sattes", error.message)    
    }
}

export const fetchAlldistricts = async()=>{
    try{
        const allDistricts = 'http://localhost:5000/api/allDistricts'
        const response = await fetch(allDistricts)
        const data = await response.json();
        return data

    }catch(error){
        console.log("error fetching districts", error.message)
    }
}

export const AddNewVillage = async(values)=>{
    try{
        const url = 'http://localhost:5000/api/addVillage'
        const response = await  axios.post(url,values)
        return response.data;

    }catch(error){
        console.log("error creating village", error.message)
        throw error
    }
}



export const updateVillage = async(villageId, values)=>{
    try{
        const url = `http://localhost:5000/api/updateVillage/${villageId}`
        const response = await axios.put(url,values)
        return response.data;

    }catch(error){
        console.log("error updating village", error.message)
        throw error
    }
}

export const fetchAllVillages = async()=>{
    try{
        const allVillages = "http://localhost:5000/api/getAllVillages"
        const response = await fetch(allVillages)
        const data = await response.json();
        return data
    }catch(error){
        console.log("error fetching the allvillages", error.message)    
    }
}
