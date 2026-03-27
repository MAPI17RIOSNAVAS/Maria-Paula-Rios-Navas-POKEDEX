import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document } from "mongoose";

@Schema()
export class Poki extends Document {
    @Prop({
        unique:true,
        index:true,
    })
    name:string
    @Prop({
        unique:true,
        index:true,
    })
    no:number
}
export const PokiSchema = SchemaFactory.createForClass(Poki)