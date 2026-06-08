const fs=require("fs")
const path=require("path")

const DB_PATH=path.join(__dirname,"../data/logs.json");

//read all logs and return empty array if file missing or corrupted

const readLogs=()=>{
    try{
        if(!fs.existsSync(DB_PATH)){
            fs.writeFileSync(DB_PATH,"[]","utf-8");
        }

        const raw=fs.readFileSync(DB_PATH,"utf-8");

        //empty file
        if(!raw||raw.trim()==="") return [];

        return JSON.parse(raw);
    }catch(err){
        console.error("fileStore.readLogs error:", err.message);
        return [];
    }
};

//write full logs array back to json file, write to temp file first and then rename, prevents file corruption if file crash mid write
const writeLogs=(logs)=>{
    try{
        const data=JSON.stringify(logs,null,2)

        const TMP_PATH=DB_PATH+".tmp";
        fs.writeFileSync(TMP_PATH,data,"utf-8");
        fs.renameSync(TMP_PATH,DB_PATH);

        return true;
    }catch(err){
        console.error("fileStore.writeLogs error:", err.message);
        return false;
    }
};

//append single log entry to file,reads current logs, pushes new one and writes back.

const appendLog=(logEntry)=>{
    const logs=readLogs();
    logs.push(logEntry);
    return writeLogs(logs);
};

module.exports={readLogs,writeLogs,appendLog};