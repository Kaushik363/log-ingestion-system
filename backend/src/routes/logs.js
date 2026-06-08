const express=require("express");
const { randomUUID } = require("crypto")
const {appendLog, readLogs}=require("../utils/fileStore");
const {validateLog}=require("../middleware/validate");

const router=express.Router();


router.post("/",validateLog,(req,res)=>{
    try{
        const logEntry={
            id: randomUUID(),
            ...req.body,
        };

        const success=appendLog(logEntry);

        if(!success){
            return res.status(500).json({
                error: "Failed to persist log entry. Please try again.",
            });
        }

        const io=req.app.get("io");
        io.emit("new_log",logEntry);

        return res.status(201).json(logEntry);
    }catch(err){
        console.error("POST /logs error:", err.message);
        return res.status(500).json({
            error: "Internal server error during log ingestion.",
        });
    }
});

//get logs 
const buildFilterFn=(query)=>{
    const{
        level,
        message,
        resourceId,
        timestamp_start,
        timestamp_end,
        traceId,
        spanId,
        commit,
    }=query;

    const msgLower=message? message.toLowerCase(): null;
    const tsStart = timestamp_start ? new Date(timestamp_start) : null;
    const tsEnd = timestamp_end ? new Date(timestamp_end) : null;

    return (log)=>{
        if(level&&log.level!==level) return false;

        if (msgLower && !log.message.toLowerCase().includes(msgLower)) return false;

        if(
            resourceId && log.resourceId.toLowerCase() !== resourceId.toLowerCase()
        ) return false;

        if (tsStart && new Date(log.timestamp) < tsStart) return false;

        if (tsEnd && new Date(log.timestamp) > tsEnd) return false;

        if (traceId && log.traceId !== traceId) return false;

        if (spanId && log.spanId !== spanId) return false;

        if (commit && log.commit !== commit) return false;

        return true;
    };
};

router.get("/",(req,res)=>{
    try{
        const logs=readLogs();

        const filterFn=buildFilterFn(req.query);
        const filtered=logs.filter(filterFn).sort((a,b)=> new Date(b.timestamp)-new Date(a.timestamp));

        return res.status(200).json(filtered);
    }catch(err){
        console.error("GET /logs error:", err.message);
        return res.status(500).json({
            error: "Internal server error during log retrieval.",
        });
    }
});

module.exports=router;