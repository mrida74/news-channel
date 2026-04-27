import { InferSchemaType, Model, Schema, model, models } from "mongoose";

const submissionSchema = new Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 160 },
    description: { type: String, required: true, trim: true, maxlength: 4000 },
    date: { type: Date, required: true },
    location: { type: String, required: true, trim: true, maxlength: 180 },
    category: {
      type: String,
      enum: ["Violence", "Mob Incident"],
      required: true,
    },
    people: { type: String, default: null, trim: true, maxlength: 400 },
    source: { type: String, required: true, trim: true },
    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
      index: true,
    },
  },
  {
    timestamps: true,
    collection: "submissions",
  },
);

submissionSchema.index({ category: 1, status: 1, date: -1 });
submissionSchema.index({ status: 1, createdAt: -1 });

export type SubmissionDocument = InferSchemaType<typeof submissionSchema> & {
  _id: string;
  createdAt: Date;
  updatedAt: Date;
};

const Submission =
  (models.Submission as Model<SubmissionDocument>) ||
  model<SubmissionDocument>("Submission", submissionSchema);

export default Submission;
