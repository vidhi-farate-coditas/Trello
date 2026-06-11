import { DataTypes, Model, type CreationOptional, type ForeignKey, type InferAttributes, type InferCreationAttributes } from "sequelize";
import { sequelize } from "../../connecions/pg.connection.js";
import { email } from "zod";
import  {Role} from "../role/roles.schemas.js";
import  {Tenant} from "../tenant/tenant.schemas.js";
import type { UUID } from "node:crypto";

export class Users extends Model<InferAttributes<Users>,InferCreationAttributes<Users>>{
  declare id : CreationOptional<string>
  declare name :string
  declare email:string
  declare password:string
  declare role_id :ForeignKey<Role["id"]>
  declare tenant_id :ForeignKey<Tenant["id"]>
  declare pwd_version:number 

}

Users.init({
  id:{
    type:DataTypes.UUID,
    primaryKey:true,
    defaultValue:()=>crypto.randomUUID()
  },
  name:{
    type:DataTypes.STRING,
    allowNull:false

  },
  email:{
    type:DataTypes.STRING,
    allowNull:false
  },
  password:{
    type:DataTypes.STRING,
    allowNull:false
  },
  role_id:{
    type:DataTypes.UUID,
    allowNull:false,
    references:{model: Role, key: "id"},

  },
  tenant_id:{
    type:DataTypes.UUID,
    allowNull:false,
    references:{model: Tenant, key: "id"}
  },
  pwd_version: {
    type: DataTypes.INTEGER,
    allowNull: true,
    defaultValue: 0
  },
},{
  sequelize,
  tableName:"user",
  timestamps:true
});


Users.bulkCreate([{
name:'viddhi',email:'vd@gmail.com',password:'password',role_id:'04867c78-d1df-47e3-9555-9f351f294e52',tenant_id:'1a70d8b1-5ecd-49fc-afcb-60d42dc0c1b5',pwd_version:0
}])