const fs = require('fs');
const path = require('path');

function getWritableUploadsRoot() {
  if (process.env.VERCEL) {
    return path.join('/tmp', 'uploads');
  }
  return path.join(__dirname, '..', 'uploads');
}

function resolveUploadDir(bucket) {
  const dir = path.join(getWritableUploadsRoot(), bucket);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  return dir;
}

function getStaticUploadDirs() {
  const bundled = path.join(__dirname, '..', 'uploads');
  if (process.env.VERCEL) {
    return [path.join('/tmp', 'uploads'), bundled];
  }
  return [bundled];
}

function findUploadedFilePath(bucket, fileName) {
  const candidates = [
    path.join(getWritableUploadsRoot(), bucket, fileName),
    path.join(__dirname, '..', 'uploads', bucket, fileName),
  ];
  return candidates.find((candidate) => fs.existsSync(candidate)) || null;
}

module.exports = {
  resolveUploadDir,
  getStaticUploadDirs,
  findUploadedFilePath,
};