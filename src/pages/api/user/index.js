import fs from 'fs';
import path from 'path';
import usersData from '@/utils/components/users/user.json';
import bcrypt from "bcryptjs";


export default async function handler(req, res) {
    // await dbConnect();

    const { method } = req;

    switch (method) {
        case 'GET':
            try {
                const { id } = req.query;
                if (id) {
                    const user = usersData.find(u => u._id.$oid === id);
                    if (user) {
                        res.status(200).json({ success: true, data: user });
                    } else {
                        res.status(404).json({ success: false, message: 'User not found' });
                    }
                } else {
                    res.status(200).json({ success: true, data: usersData });
                }
            } catch (error) {
                res.status(400).json({ success: false, message: error.message });
            }
            break;
        case 'POST':
            try {
                const { name, email, password, role, teamId } = req.body;

                // Basic validation
                if (!name || !email || !password) {
                    return res.status(400).json({ success: false, message: 'Please enter all required fields.' });
                }

                // Email format validation
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(email)) {
                    return res.status(400).json({ success: false, message: 'Please enter a valid email address.' });
                }

                // Check if user already exists
                const existingUser = usersData.find(u => u.email === email);
                if (existingUser) {
                    return res.status(400).json({ success: false, message: 'User with this email already exists.' });
                }

                // Password hashing - for now, just store as plain text or use a simple hash
                // In a real application, you would use bcrypt or similar for hashing
                const newUser = {
                    _id: { $oid: Date.now().toString() }, // Simple unique ID for now
                    name,
                    email,
                    password,
                    role: role || 'viewer',
                    teamId: teamId || null,
                    createdAt: { $date: new Date().toISOString() },
                    __v: 0,
                };

                usersData.push(newUser);
                const filePath = path.join(process.cwd(), 'src/utils/components/users/user.json');
                fs.writeFileSync(filePath, JSON.stringify(usersData, null, 2));

                res.status(201).json({ success: true, data: newUser });
            } catch (error) {
                res.status(400).json({ success: false, message: error.message });
            }
            break;
        case 'PUT':
            try {
                const { id } = req.query;
                const { name, role, teamId } = req.body;

                const userIndex = usersData.findIndex(u => u._id.$oid === id);

                if (userIndex === -1) {
                    return res.status(404).json({ success: false, message: 'User not found' });
                }

                if (name) usersData[userIndex].name = name;
                if (role) usersData[userIndex].role = role;
                if (teamId) usersData[userIndex].teamId = teamId;

                usersData[userIndex].updatedAt = { $date: new Date().toISOString() };

                const filePath = path.join(process.cwd(), 'src/utils/components/users/user.json');
                fs.writeFileSync(filePath, JSON.stringify(usersData, null, 2));

                res.status(200).json({ success: true, data: usersData[userIndex] });
            } catch (error) {
                res.status(400).json({ success: false, message: error.message });
            }
            break;
        case 'DELETE':
            try {
                const { id } = req.query;

                const initialLength = usersData.length;
                const updatedUsers = usersData.filter(u => u._id.$oid !== id);

                if (updatedUsers.length === initialLength) {
                    return res.status(404).json({ success: false, message: 'User not found' });
                }

                usersData.splice(0, usersData.length, ...updatedUsers); // Replace all elements

                const filePath = path.join(process.cwd(), 'src/utils/components/users/user.json');
                fs.writeFileSync(filePath, JSON.stringify(usersData, null, 2));

                res.status(200).json({ success: true, data: {} });
            } catch (error) {
                res.status(400).json({ success: false, message: error.message });
            }
            break;
        default:
            res.status(400).json({ success: false, message: 'Invalid request method' });
            break;
    }
}
