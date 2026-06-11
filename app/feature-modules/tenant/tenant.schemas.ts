import type { UUID } from "node:crypto";
import { domainToASCII } from "node:url";
import { DataTypes, Model, type CreationOptional, type ForeignKey, type InferAttributes, type InferCreationAttributes } from "sequelize";
import { sequelize } from "../../connecions/pg.connection.js";
import  { Subscription } from "../subscription/subscription.schemas.js";

export class Tenant extends Model <InferAttributes<Tenant>,InferCreationAttributes<Tenant>>{
  declare id :CreationOptional<string>
  declare name:string
  declare subscription_id:ForeignKey<Subscription["id"]>
  declare logo :string

  
}

Tenant.init({
  id:{
    type:DataTypes.UUID,
    primaryKey:true,
    defaultValue:crypto.randomUUID()
  },
  name:{
    type:DataTypes.STRING,
    allowNull:false
  },
  subscription_id:{
    type:DataTypes.UUID,
    allowNull:false,
    references:{model: Subscription, key: "id"}

  },
  logo:{
    type:DataTypes.STRING,
    allowNull:false
  }
},{
  sequelize,
  tableName:"tenant",
  timestamps:true
  
})

const tenant1 = await Tenant.create({name:'coditas',subscription_id:'2bb1c628-96a3-44ae-a705-b657859b02a5',logo:'wertyuilkjhvc'})