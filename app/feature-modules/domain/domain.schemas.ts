import type { UUID } from "node:crypto";
import { Model, type InferAttributes, type InferCreationAttributes } from "sequelize";
import { sequelize } from "../../connecions/pg.connection.js";

export class Domain extends Model<InferAttributes<Domain>,InferCreationAttributes<Domain>>{
  declare id : UUID
  declare name :string
  declare tenant_id :UUID

}

Domain.init({
  id:{
    type:"UUID",
    primaryKey:true,
    defaultValue:()=>crypto.randomUUID()
  },
  name:{
    type:"STRING",
    allowNull:false

  },
  tenant_id:{
    type:"UUID",
    allowNull:false
  }
},{
  sequelize,
  tableName:"domain",
  timestamps:true
})