import mongoose from "mongoose";

const resumeSchema = new mongoose.Schema({
     jobname: {
        type: String,
        required: true,
      },
      companyname: {
        type: String,
        required: true,
      },
      overallScore: {
        type: Number,
        required: true,
      },

      resumePhoto: {
        type: String,   
        required: true,
      },
}
, { timestamps: true });

const Resume = mongoose.model("Resume", resumeSchema);

export default Resume;