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