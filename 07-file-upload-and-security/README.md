# Category 07: File Upload & API Security (Assignments 19 & 20)

## Setup & Run Instructions

```bash
cd 07-file-upload-and-security
npm install
```

- **Assignment 19 (Multer File Upload)**: `node assignment-19-upload.js` (`npm run a19`)
- **Assignment 20 (JWT + CORS + Rate Limit)**: `node assignment-20-security.js` (`npm run a20`)

---

## Postman Testing Commands

### Assignment 19: File Upload (`POST http://localhost:3000/api/upload`)
1. Method: `POST`, URL: `http://localhost:3000/api/upload`
2. Go to **Body** -> select **form-data**.
3. Key: `file` -> change type dropdown from `Text` to **File**.
4. Value: Select a `.pdf`, `.jpg`, `.png`, or `.docx` file (under 5 MB).
5. Send -> Returns `200 OK` and saves file inside `uploads/`.
6. Test error cases:
   - Send without file -> `400 No file uploaded`.
   - Upload `.exe` or `.txt` -> `400 Invalid file type`.

### Assignment 20: JWT + CORS + Rate Limiting
1. **Login** (`POST http://localhost:3000/api/login`):
   ```json
   { "email": "admin@college.edu", "password": "admin123" }
   ```
2. **Access Protected API** (`GET http://localhost:3000/api/secure-data`):
   - **Authorization**: `Bearer Token` -> paste token from step 1.
3. **Test Rate Limiting**: Send `GET /api/secure-data` or `POST /api/login` more than **5 times in 1 minute** -> 6th request returns `429 Too Many Requests`.

---

## Database Details
- Assignment 19 stores files locally in `07-file-upload-and-security/uploads/`.
- Assignment 20 uses in-memory demo credentials (`admin@college.edu` / `admin123`) so it runs immediately without external DB setup.

---

## 10 Related Exam Questions & Solutions

### Assignment 19 (Multer File Upload)
1. **Upload multiple files at once (`upload.array('files', 5)`).**
   ```js
   app.post('/api/upload-multiple', upload.array('files', 5), (req, res) => {
     res.json({ count: req.files.length, files: req.files });
   });
   ```
2. **Restrict upload strictly to images (`image/jpeg`, `image/png`) using `file.mimetype`.**
   ```js
   if (!['image/jpeg', 'image/png'].includes(file.mimetype)) return cb(new Error('Images only'));
   ```
3. **Limit file size to `2 MB` (`limits: { fileSize: 2 * 1024 * 1024 }`).**
   ```js
   const upload = multer({ storage, limits: { fileSize: 2 * 1024 * 1024 } });
   ```
4. **List all uploaded files (`GET /api/files`) using `fs.readdir`.**
   ```js
   app.get('/api/files', (req, res) => {
     fs.readdir(uploadDir, (err, files) => res.json({ files }));
   });
   ```
5. **Download an uploaded file (`GET /api/download/:filename`) using `res.download()`.**
   ```js
   app.get('/api/download/:filename', (req, res) => {
     res.download(path.join(uploadDir, req.params.filename));
   });
   ```
6. **Delete an uploaded file (`DELETE /api/files/:filename`) using `fs.unlink`.**
   ```js
   fs.unlink(path.join(uploadDir, req.params.filename), (err) => { ... });
   ```
7. **Handle `LIMIT_FILE_SIZE` Multer error code specifically.**
   ```js
   if (err.code === 'LIMIT_FILE_SIZE') return res.status(400).json({ message: 'File exceeds 5MB limit' });
   ```
8. **Store uploaded file metadata (filename, size, path) in MongoDB.**
   ```js
   await FileModel.create({ filename: req.file.filename, size: req.file.size, path: req.file.path });
   ```
9. **Upload files into separate folders by extension (e.g. `uploads/images`, `uploads/docs`).**
   ```js
   const folder = ['.jpg', '.jpeg', '.png'].includes(ext) ? 'uploads/images' : 'uploads/docs';
   ```
10. **Serve uploaded files statically via `app.use('/uploads', express.static('uploads'))`.**
    ```js
    app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
    ```

### Assignment 20 (Security: JWT, CORS, Rate Limiting)
1. **Allow all origins in CORS (`app.use(cors())`) vs restricted origins.**
   - `cors()` allows `*`; `cors({ origin: 'http://localhost:5173' })` restricts to a specific frontend.
2. **Apply stricter rate limit specifically to `/api/login` (e.g., 3 attempts per 5 mins).**
   ```js
   const loginLimiter = rateLimit({ windowMs: 5 * 60 * 1000, max: 3 });
   app.post('/api/login', loginLimiter, loginHandler);
   ```
3. **Add `helmet` middleware for secure HTTP headers.**
   ```js
   const helmet = require('helmet');
   app.use(helmet());
   ```
4. **Enable `credentials: true` in CORS for cookies/auth headers.**
   ```js
   app.use(cors({ origin: 'http://localhost:5173', credentials: true }));
   ```
5. **Check `X-RateLimit-Remaining` header in Postman response.**
   - Enabled via `standardHeaders: true` in `rateLimit(...)`.
6. **Return custom `429` JSON error with `retryAfter` seconds.**
   ```js
   handler: (req, res) => res.status(429).json({ error: 'Rate limit exceeded', retryAfter: '60s' })
   ```
7. **Use `dotenv` to load `JWT_SECRET` from `.env` instead of hardcoding.**
   ```js
   require('dotenv').config();
   const JWT_SECRET = process.env.JWT_SECRET;
   ```
8. **Skip rate limiting for health-check endpoint (`GET /health`).**
   ```js
   const apiLimiter = rateLimit({ windowMs: 60000, max: 5, skip: (req) => req.path === '/health' });
   ```
9. **Configure dynamic CORS origin function to allow only whitelisted domains.**
   ```js
   cors({ origin: (origin, cb) => (!origin || allowed.includes(origin) ? cb(null, true) : cb(new Error('CORS blocked'))) })
   ```
10. **Limit JSON payload size (`app.use(express.json({ limit: '10kb' }))`) to prevent DoS attacks.**
    ```js
    app.use(express.json({ limit: '10kb' }));
    ```
