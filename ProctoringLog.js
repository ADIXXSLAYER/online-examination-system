const mongoose = require("mongoose");

const proctoringLogSchema = new mongoose.Schema(
  {
    exam: { type: mongoose.Schema.Types.ObjectId, ref: "Exam", required: true },
    student: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    eventType: {
      type: String,
      enum: ["TAB_SWITCH", "WINDOW_BLUR", "NO_FACE", "MULTIPLE_FACES", "AUDIO_MUTED", "CAMERA_OFF", "FULLSCREEN_EXIT", "SYSTEM"],
      required: true
    },
    message: { type: String, required: true },
    severity: { type: String, enum: ["low", "medium", "high"], default: "medium" },
    warningCount: { type: Number, default: 0 },
    metadata: { type: Object, default: {} }
  },
  { timestamps: true }
);

module.exports = mongoose.model("ProctoringLog", proctoringLogSchema);
