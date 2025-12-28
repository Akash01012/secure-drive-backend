// import mongoose from "mongoose";

// const fileSchema = new mongoose.Schema(
//   {
//     owner: { type: String, index: true },     // folder name
//     email: { type: String, required: true },  // owner email

//     originalName: String,
//     storedName: String,
//     mimeType: String,
//     size: Number,
//     hash: String,

//     expiresAt: Date,

//     isOneTime: { type: Boolean, default: false },
//     isUsed: { type: Boolean, default: false },

//     downloadCount: { type: Number, default: 0 }
//   },
//   { timestamps: true }
// );

// fileSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

// export default mongoose.model("File", fileSchema);


import mongoose from "mongoose";

const fileSchema = new mongoose.Schema(
  {
    owner: { type: String, index: true },     // folder name
    email: { type: String, required: true },  // owner email

    originalName: String,

    //  Cloudinary public_id
    storedName: String,

    // Cloudinary CDN URL (IMPORTANT)
    path: String,

    mimeType: String,
    size: Number,
    hash: String,

    expiresAt: Date,

    isOneTime: { type: Boolean, default: false },
    isUsed: { type: Boolean, default: false },

    downloadCount: { type: Number, default: 0 }
  },
  { timestamps: true }
);

// auto delete expired files
fileSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

// faster folder ownership checks
fileSchema.index({ owner: 1, email: 1 });

export default mongoose.model("File", fileSchema);
