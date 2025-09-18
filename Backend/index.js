import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import multer from 'multer';
import docxToPDF from 'docx-pdf';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = process.env.PORT || 8000;

app.use(cors());


const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, "uploads");
    },
    filename: function (req, file, cb) {
        cb(null, file.originalname);
    },
});

const upload = multer({ storage: storage });

app.post("/convertFile", upload.single("file"), (req, res, next) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                message: "No file uploaded",
            });
        }

       
        let fileName = path.parse(req.file.originalname).name;

        let outputPath = path.join(__dirname, "files", `${fileName}.pdf`);

        docxToPDF(req.file.path, outputPath, (err, result) => {
            if (err) {
                return res.status(500).json({
                    message: "Error converting docx to pdf",
                });
            }
            
            res.download(outputPath, `${fileName}.pdf`, () => {
                console.log("File downloaded successfully");
            });
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "Internal server error",
        });
    }
});

app.listen(port, () => {
    console.log("Server started on port " + port);
});
