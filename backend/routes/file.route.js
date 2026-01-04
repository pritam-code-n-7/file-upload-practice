import express from 'express';
import { fileUploadController, upload } from '../controllers/file.controller.js';

const router = express.Router();

router.post('/upload', upload.single('dropZoneFile'), fileUploadController)

export default router;