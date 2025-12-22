import mongoose from "mongoose";

const lessonSchema = new mongoose.Schema({
  title: { type: String, required: true },
  videoUrl: { type: String, required: true },

  duration: { type: Number }, // seconds
  order: { type: Number, default: 0 },

  isFree: { type: Boolean, default: false },
  isPreview: { type: Boolean, default: false },
});


const courseSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    instructor: String,
    duration: String,
    level: String,

    price: { type: Number, default: 0 },
    rating: { type: Number, default: 4.5 },

    // 🟢 NEW FEATURES
    status: {
      type: String,
      enum: ["published", "draft", "disabled"],
      default: "draft",
    },

    thumbnail: {
      type: String, // image URL
    },

    lessons: [lessonSchema],
  },
  { timestamps: true }
);

const Course =
  mongoose.models.Course || mongoose.model("Course", courseSchema);

export default Course;
