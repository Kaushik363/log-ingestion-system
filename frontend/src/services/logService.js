import axios from "axios";

const BASE_URL="http://localhost:3000";

const api=axios.create({
    baseURL: BASE_URL,
    timeout: 10000,
});

//fetch logs
export const fetchLogs=async(filters={})=>{
    const cleanParams=Object.fromEntries(
        Object.entries(filters).filter(([__dirname,v])=>v!=="")
    );

    const response=await api.get("/logs",{ params: cleanParams});
    return response.data;
};


export const ingestLog = async (logEntry) => {
  const response = await api.post("/logs", logEntry);
  return response.data;
};
