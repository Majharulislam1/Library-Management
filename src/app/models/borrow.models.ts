

import { Schema, model, Types } from "mongoose";
import { BorrowInterface } from "../interface/borrow.interface";
import { BookModel } from "./book.models";


const borrowSchema = new Schema<BorrowInterface>({
    book: { type: Schema.Types.ObjectId, required: true },
    quantity: { type: Number, required: true, min: 1 },
    dueDate: { type: Date, required: true }
},
    { timestamps: true, versionKey: false }
);

borrowSchema.pre('save', async function () {
    const borrow = this;
    // console.log(borrow);
    await BookModel.decrementCopies(borrow.book.toString(), borrow.quantity);

});


const BorrowModel = model("Borrow", borrowSchema);
export default BorrowModel;