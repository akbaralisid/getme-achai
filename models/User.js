import mongoose, {Schema, model} from 'mongoose';
 


const UserSchema = new Schema({
 name: {type:"string"},
 email: {type:"string", require:true},
 username: {type:"string", require:true},
 profilepic: {type:"string"},
 coverpic: {type:"string"},
 razorpayid:{type:"string"},
 razorpaysecret: {type:"string"},
   createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt : {
        type: Date,
        default: Date.now
    },

});

export default mongoose.models.User || model('User', UserSchema);