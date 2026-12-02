# Category 05: Auth, JWT, Bcrypt & RBAC (Assignments 14–17)

## Setup & Run Instructions

```bash
cd 05-auth-jwt-bcrypt-rbac
npm install
```

- **Assignment 14 (Register & Login)**: `node assignment-14-register-login.js` (`npm run a14`)
- **Assignment 15 (JWT Auth & Protected Profile)**: `node assignment-15-jwt-auth.js` (`npm run a15`)
- **Assignment 16 (Bcrypt Password Hashing)**: `node assignment-16-bcrypt.js` (`npm run a16`)
- **Assignment 17 (Role-Based Access Control)**: `node assignment-17-rbac.js` (`npm run a17`)

---

## Database Details
- **MongoDB URI**: `mongodb://127.0.0.1:27017/collegeDB`
- **Database**: `collegeDB`
- **Collections**: `users_a14`, `users_a15`, `users_a16`, `users_a17`

---

## Postman Testing Commands

### 1. Register (`POST http://localhost:3000/api/register`)
```json
{
  "name": "Prathamesh",
  "email": "prathamesh@college.edu",
  "password": "password123",
  "role": "Admin"
}
```
*(Omit `role` for Assignments 14–16; use `"Admin"`, `"Faculty"`, or `"Student"` for Assignment 17.)*

### 2. Login (`POST http://localhost:3000/api/login`)
```json
{
  "email": "prathamesh@college.edu",
  "password": "password123"
}
```
Copy the returned `token` (in Assignments 15 & 17).

### 3. Protected Route (`GET http://localhost:3000/api/profile` — Assignment 15)
- **Authorization Tab**: Select `Bearer Token` -> paste `<token>`.
- Or **Headers**: `Authorization: Bearer <token>`

### 4. RBAC Routes (Assignment 17)
| Method | Endpoint | Allowed Roles | Unauthorized Role |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/records` | Admin, Faculty, Student | `401` if no token |
| `POST` | `/api/records` | Admin, Faculty | Student -> `403 Forbidden` |
| `PUT` | `/api/records/1` | Admin, Faculty | Student -> `403 Forbidden` |
| `DELETE` | `/api/records/1` | Admin only | Faculty / Student -> `403 Forbidden` |

---

## 10 Related Exam Questions & Solutions

### Assignment 14 (Register & Login)
1. **Return user count (`GET /api/users/count`).** -> `const count = await User.countDocuments();`
2. **Exclude password field when listing users.** -> `await User.find().select('-password');`
3. **Validate password contains at least 1 number.** -> `/\d/.test(password)`
4. **Trim and lowercase email before querying.** -> `email.trim().toLowerCase()`
5. **Update user name (`PUT /api/users/:id`).** -> `User.findByIdAndUpdate(id, { name }, { new: true })`
6. **Delete user account (`DELETE /api/users/:id`).** -> `User.findByIdAndDelete(id)`
7. **Handle Mongoose duplicate key `11000` cleanly.** -> `if (err.code === 11000) return res.status(409).json({ message: 'Email exists' });`
8. **Implement `GET /api/users` with pagination.** -> `User.find().select('-password').skip((page - 1) * limit).limit(limit)`
9. **Check email availability (`GET /api/check-email?email=...`).** -> `const exists = await User.exists({ email }); res.json({ available: !exists });`
10. **Store `lastLogin` timestamp on successful login.** -> `user.lastLogin = new Date(); await user.save();`

### Assignment 15 (JWT Auth)
1. **Extract `userId` from `req.user` inside protected routes.** -> `req.user.id`
2. **Handle `TokenExpiredError` vs `JsonWebTokenError` separately.** -> `if (err.name === 'TokenExpiredError') return res.status(401).json({ message: 'Token expired' });`
3. **Generate a refresh token with `7d` expiry.** -> `jwt.sign(payload, REFRESH_SECRET, { expiresIn: '7d' })`
4. **Verify token via `GET /api/verify` endpoint.** -> Return `{ valid: true, user: req.user }` behind `authenticateToken`.
5. **Change token expiry to `15m` or `24h`.** -> `{ expiresIn: '15m' }`
6. **Protect multiple routes using `router.use(authenticateToken)`.** -> Applies middleware to all routes below it.
7. **Return `403` when token is invalid vs `401` when token is missing.** -> `if (!token) return res.status(401)` and `catch { return res.status(403) }`.
8. **Update logged-in user's profile (`PUT /api/profile`) using `req.user.id`.** -> `await User.findByIdAndUpdate(req.user.id, { name: req.body.name }, { new: true })`
9. **Decode JWT without verifying (`jwt.decode(token)`) for debugging.** -> `const payload = jwt.decode(token);`
10. **Implement logout with token blacklist array.** -> `blacklist.push(token);` and reject if `blacklist.includes(token)`.

### Assignment 16 (Bcrypt)
1. **Hash password automatically in Mongoose `pre('save')` hook.** -> `userSchema.pre('save', async function () { if (this.isModified('password')) this.password = await bcrypt.hash(this.password, 10); });`
2. **Explain salt rounds (`10` vs `12`).** -> Higher rounds increase security and computation time exponentially.
3. **Implement Change Password (`PUT /api/change-password`).** -> Verify `oldPassword` with `bcrypt.compare`, then hash `newPassword`.
4. **Never return `password` hash in login/profile JSON.** -> Use `.select('-password')` or destructure.
5. **Generate salt explicitly with `bcrypt.genSalt(10)`.** -> `const salt = await bcrypt.genSalt(10); const hash = await bcrypt.hash(pwd, salt);`
6. **Compare sync vs async (`bcrypt.compare` vs `bcrypt.compareSync`).** -> Always prefer async `await bcrypt.compare()` so the event loop is not blocked.
7. **Reject weak passwords (`< 8` chars or no uppercase).** -> Regex check before hashing.
8. **Add a `verifyPassword` instance method on `userSchema.methods`.** -> `userSchema.methods.verifyPassword = function(pwd) { return bcrypt.compare(pwd, this.password); };`
9. **Re-hash password when resetting via forgot-password endpoint.** -> `const hash = await bcrypt.hash(newPassword, 10); await User.updateOne({ email }, { password: hash });`
10. **Measure hashing time for different salt rounds (`8` vs `12`).** -> `console.time('hash'); await bcrypt.hash('pass', 12); console.timeEnd('hash');`

### Assignment 17 (RBAC)
1. **Add a 4th role `SuperAdmin` with full access.** -> Update `enum: ['SuperAdmin', 'Admin', 'Faculty', 'Student']`.
2. **Allow user to view only their own profile (`req.user.id === req.params.id || req.user.role === 'Admin'`).** -> Ownership + role check.
3. **Create a role-specific dashboard endpoint (`GET /api/admin/dashboard`).** -> `authenticateToken, authorizeRoles('Admin')`.
4. **Validate role on registration against allowed roles.** -> Return `400` if role not in `['Admin', 'Faculty', 'Student']`.
5. **Admin-only endpoint to change another user's role (`PATCH /api/users/:id/role`).** -> `authorizeRoles('Admin')` + `User.findByIdAndUpdate`.
6. **Return user permissions list in login response.** -> Map `role` to `['read', 'write', 'delete']`.
7. **Block self-deletion by Admin (`req.user.id === req.params.id`).** -> Return `400` if Admin tries to delete themselves.
8. **Filter users by role (`GET /api/users?role=Faculty`) for Admin.** -> `User.find({ role: req.query.role }).select('-password')`
9. **Allow Faculty to view and grade submissions, Student to only submit.** -> `authorizeRoles('Faculty')` vs `authorizeRoles('Student')`
10. **Log unauthorized (`403`) access attempts with user email and endpoint.** -> `console.warn('403 Forbidden:', req.user.email, req.originalUrl);`
