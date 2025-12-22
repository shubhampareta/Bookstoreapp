import multer from "multer";
import path from "path";

/* STORAGE */
const storage = multer.diskStorage({
  destination(req, file, cb) {
    cb(null, "uploads/");
  },
  filename(req, file, cb) {
    cb(
      null,
      `${Date.now()}${path.extname(file.originalname)}`
    );
  },
});

/* FILE FILTER */
function fileFilter(req, file, cb) {
  const allowed = /jpg|jpeg|png/;
  const ext = allowed.test(
    path.extname(file.originalname).toLowerCase()
  );
  const mime = allowed.test(file.mimetype);

  if (ext && mime) {
    cb(null, true);
  } else {
    cb("Images only (jpg, jpeg, png)");
  }
}

const upload = multer({
  storage,
  fileFilter,
});

export default upload;
