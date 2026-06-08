const REQUIRED_FIELDS={
    level: "string",
    message: "string",
    resourceId: "string",
    timestamp: "string",
    traceId: "string",
    spanId: "string",
    commit: "string",
    metadata: "object",
};

//valid log levels
const VALID_LEVELS=["error","warn","info","debug"];

//validates incoming log against schema,sends 400 with descriptive error if invalid,calls next() if valid

const validateLog=(req,res,next)=>{
    const body=req.body;

    //body must exist and be valid
    if(!body || typeof body !== "object"||Array.isArray(body)){
        return res.status(400).json({
            error: "Request body must be a JSON object.",
        });
    }

    //checking required fields and types
    for(const[field,expectedType] of Object.entries(REQUIRED_FIELDS)){
        if(body[field]=== undefined|| body[field]===null){
            return res.status(400).json({
                error: `Missing required field: "${field}"`,
            });
        }

        //checking metadata object format
        if(field==="metadata"){
            if(typeof body[field]!=="object"||Array.isArray(body[field])){
                return res.status(400).json({
                error: `Field "metadata" must be a plain object, not array or primitive.`,
                });
            }
            continue;
        }

        if (typeof body[field] !== expectedType) {
            return res.status(400).json({
                error: `Field "${field}" must be of type ${expectedType}. Got: ${typeof body[field]}`,
            });
        }
    }
    //valid levels
    if(!VALID_LEVELS.includes(body.level)){
        return res.status(400).json({
            error: `Field "level" must be one of: ${VALID_LEVELS.join(", ")}. Got: "${body.level}"`,
        });
    }

    const tsDate=new Date(body.timestamp);
    if(isNaN(tsDate.getTime())){
        return res.status(400).json({
            error: `Field "timestamp" must be a valid ISO 8601 date string. Got: "${body.timestamp}"`,
        });
    }
    next();
}

module.exports={validateLog};