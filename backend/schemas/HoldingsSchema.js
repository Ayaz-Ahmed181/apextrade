const {Schema}=require('mongoose');
const HoldingsSchema=new Schema({
    owner: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    name:String,
    qty:Number,
    price:Number,
    avg:Number,
    net:String,
    day:String,
    isLoss:Boolean,
});

module.exports={HoldingsSchema};
