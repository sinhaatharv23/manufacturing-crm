//backend/routes/leadRoutes.js
const express = require('express');
const router = express.Router();

//Import the controller layers containing our business logic routines
const pipelineController = require('../controllers/pipelineController');

/**
 * MAPPING SYSTEM REST ENDPOINTS
 * These paths define how frontend HTTP requests hook directly into specific database operations.
 */

//Route for fetching all active entries(Triggered when dashboard mounts)
router.get('/',pipelineController.fetchAllProspects);

//Route for creating a brank new lead pipeline record(Triggered by the submission form)
router.post('/',pipelineController.registerNewProspect);

//Route for modifying an existing lead record via its unique ID(Triggered by dropdown status switch or edits).
router.put('/:targetId',pipelineController.adjustProspectRecord);

//Route for deleting a lead completely from the system via its unique ID (Triggered by remove action)
router.delete('/:targetId',pipelineController.purgeProspectData);

//Export the configured router instance for our main server application to consume
module.exports = router;
