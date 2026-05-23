//backend/models/Lead.js
const mongoose = require('mongoose');
/**
 * AccountSchema : Defines the structural layout for data tracking within out BDA pipeline.
 * Using native mongoose configuration properties ensures data integrity before documents hit out database collection layers.
 */
const AccountSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true,'Contact indentifier name required'],//Prevents saving anonymous or empty leads
        trim: true //Automatically drops accidental whitespace from the beginning/end of strings
    },
    company: {
        type: String,
        required: [true,'Corporate entity name required'],//Critical flag for corporate B2B manufacturing pipelines
        trim: true
    },
    email: {
        type: String,
        required: [true,'email address required'],
        trim: true,
        lowercase: true //Standardizes incoming text email data string formats to minimize duplicates
    },
    phone: {
        type: String,
        required: [true,'phone number required'],//Kept as String to handle international area codes/formatting easily
    },
    status: {
        type: String,
        //Enforces strict state tracking stages.If an input doesn't match one of these 5 values,Mongoose rejects it.
        enum: ['New','Contacted','In Negotiation','Won','Lost'],
        default: 'New'//New entries enter the pipeline automatically at the baseline level
    },
    assignedBDA:{
        type:String,
        default: 'Unassigned',//Defaults to unassigned pool so team leads can manually dispatch them later
        trim: true
    },
    value:{
        type: Number,
        default: 0 //Numeric currency tracking to calculate aggregate dashboard pipeline metrics dynamically
    },
    notes: {
        type: String,
        default: '' //Text block area to keep comprehensive tracking log records from client phone interactions.
    }
}, {
    //Automatically injects and handles 'createdAt' and 'updatedAt' date variables internally
    //Excellent for tracking how long a deal has been stuck in a specific pipeline status stage.
    timestamps: true
});
//Compile the schema structure into a usable database data interface model names 'Lead'
module.exports = mongoose.model('Lead', AccountSchema);