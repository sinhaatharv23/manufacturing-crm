//backend/controllers/pipelineController.js
const ProspectModel = require('../models/Lead');

/**
 * 1. Fetch all Prospects(Read Routine)
 * Action: Retrieves the entire list of pipeline leads from MongoDB to populate the frontend dashboard.
 * Feature : Uses .sort({updatedAt: -1}) to ensure recently modified records appear at the top.
 */
/**
 * 1. Fetch all Prospects (Read Routine) - CORRECTED
 */
const fetchAllProspects = async (req, res) => {
    try {
        // "PropspectModel" ko badal kar "ProspectModel" kar diya hai
        const operationalData = await ProspectModel.find({}).sort({ updatedAt: -1 });
        return res.status(200).json(operationalData);
    } catch (error) {
        return res.status(500).json({
            systemFailure: 'Unable to retrieve data registry',
            details: error.message
        });
    }
};
/**
 * 2. Register new Prospect(Create Routine)
 * Action: Accepts the validated payload from the registration form and saves it as a new database document.
 */
const registerNewProspect = async(req,res)=>{
    try{
        //Extract incoming structure from the request body.
        const freshPayload = new ProspectModel(req.body);
        const savedDocument = await freshPayload.save();//Direct persistence inside MongoDB
        return res.status(201).json(savedDocument);//201 => successful creation
    }catch(error){
        //Triggers if structural validation rules (e.g.,missing required fields) are breached
        return res.status(400).json({
            systemFailure: 'Data structural validation failed',
            details: error.message
        });
    }
};
/**
 * 3. Adjust Prospect records(Update Routine)
 * Action: Modifies target fields(like switching status from 'New' to 'Won') using a unique identifier.
 */
const adjustProspectRecord = async(req,res)=>{
    const {targetId} = req.params; //Extract the distinct object identifier from request parameters
    try{
        const alteredRegistry = await ProspectModel.findByIdAndUpdate(
            targetId,
            req.body,//Contains the dynamic field updates dispatched by the client view
            {returnDocument: 'after', runValidators: true}
        );
        if(!alteredRegistry){
            return res.status(404).json({
                systemFailure: 'Record missing from index'
            });
        }
        return res.status(200).json(alteredRegistry);
    }catch(error){
        return res.status(400).json({
            systemFailure: 'Modification routine interrupted',
            details: error.message
        });
    }
};

/**
 * 4. Purge Prospect Data (Delete Routine)
 * Action: Permanently removes a specific prospect record from the database using its unique identifier.
 */
const purgeProspectData = async(req,res)=>{
    const {targetId} = req.params;//Target identification retrieval
    try{
        const matchingEntity = await ProspectModel.findByIdAndDelete(targetId);//Direct database deletion drop
        if(!matchingEntity){
            return res.status(404).json({
                systemFailure: 'No matching profile discovered'
            });
        }
        return res.status(200).json({
            statusMessage: 'Pipeline entity purged successfully'
        });
    }catch(error){
        return res.status(500).json({
            systemFailure: 'Purge operation dropped',
            details: error.message
        });
    }};
    //Exporting the service modules to link directly with the API routing architecture
module.exports = {
    fetchAllProspects,
    registerNewProspect,
    adjustProspectRecord,
    purgeProspectData
};