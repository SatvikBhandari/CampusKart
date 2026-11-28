const multer = require('multer');
const path = require('path');

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5000000 },
  fileFilter: (req, file, cb) => {
    const allowedExt = /\.(jpeg|jpg|png|webp)$/i;
    const allowedMime = /^image\/(jpeg|png|webp)$/;

    if (
      allowedExt.test(path.extname(file.originalname)) &&
      allowedMime.test(file.mimetype)
    ) {
      return cb(null, true);
    }

    cb(new Error('Only JPEG, PNG and WebP images are allowed'));
  }
});

module.exports = upload;