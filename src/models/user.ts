import {
	type AggregatePaginateModel,
	type Model,
	model,
	Schema,
} from "mongoose";
import aggrigatePaginate from "mongoose-aggregate-paginate-v2";
import mongoosePaginate from "mongoose-paginate-v2";
import z from "zod";

const userSchema = new Schema(
	{
		name: { type: String, required: true },
		email: { type: String, required: true, unique: true },
		password: { type: String, required: true },

		isSuperuser: { type: Boolean, default: false }, // bypass all checks
		isActive: { type: Boolean, default: true },
		isStaff: { type: Boolean, default: false }, // can access admin panel

		// Django-like: permissions via groups OR directly
		groups: [
			{
				type: Schema.Types.ObjectId,
				ref: "Group",
			},
		],
		userPermissions: [
			{
				type: Schema.Types.ObjectId,
				ref: "Permission",
			},
		],
	},
	{ timestamps: true },
);

export const User: Model<any> = model("User", userSchema);
