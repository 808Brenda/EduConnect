import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { db, UserDoc } from '../db/database.js';
import { JWT_SECRET } from '../middleware/auth.js';

export class UserService {
  static async register(data: {
    email: string;
    username: string;
    password: string;
    role?: 'student' | 'instructor';
    name?: string;
  }): Promise<{ user: Omit<UserDoc, 'passwordHash'>; token: string }> {
    const emailLower = data.email.toLowerCase().trim();
    const usernameClean = data.username.trim();

    if (!emailLower || !usernameClean || !data.password) {
      throw { status: 400, message: 'Email, username, and password are required.' };
    }

    if (data.password.length < 6) {
      throw { status: 400, message: 'Password must be at least 6 characters long.' };
    }

    const existingEmail = db.users.find(u => u.email.toLowerCase() === emailLower);
    if (existingEmail) {
      throw { status: 400, message: 'An account with this email address already exists.' };
    }

    const existingUsername = db.users.find(u => u.username.toLowerCase() === usernameClean.toLowerCase());
    if (existingUsername) {
      throw { status: 400, message: 'Username is already taken. Please choose another.' };
    }

    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(data.password, salt);

    const newUser: UserDoc = {
      id: `usr_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
      email: emailLower,
      username: usernameClean,
      passwordHash,
      name: data.name || usernameClean,
      bio: '',
      avatarUrl: `https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80`,
      role: data.role || 'student',
      createdAt: new Date().toISOString()
    };

    db.users.push(newUser);
    db.commit();

    const token = jwt.sign(
      { id: newUser.id, email: newUser.email, username: newUser.username, role: newUser.role },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    const { passwordHash: _, ...userWithoutPassword } = newUser;
    return { user: userWithoutPassword, token };
  }

  static async login(data: {
    email: string;
    password: string;
  }): Promise<{ user: Omit<UserDoc, 'passwordHash'>; token: string }> {
    const emailLower = data.email.toLowerCase().trim();

    if (!emailLower || !data.password) {
      throw { status: 400, message: 'Email and password are required.' };
    }

    const user = db.users.find(u => u.email.toLowerCase() === emailLower);
    if (!user) {
      throw { status: 401, message: 'Invalid credentials. User not found.' };
    }

    const isMatch = await bcrypt.compare(data.password, user.passwordHash);
    if (!isMatch) {
      throw { status: 401, message: 'Invalid credentials. Password incorrect.' };
    }

    const token = jwt.sign(
      { id: user.id, email: user.email, username: user.username, role: user.role },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    const { passwordHash: _, ...userWithoutPassword } = user;
    return { user: userWithoutPassword, token };
  }

  static getUserById(userId: string): Omit<UserDoc, 'passwordHash'> {
    const user = db.users.find(u => u.id === userId);
    if (!user) {
      throw { status: 404, message: 'User profile not found.' };
    }
    const { passwordHash: _, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }

  static updateUserProfile(
    userId: string,
    updates: { name?: string; bio?: string; avatarUrl?: string; role?: 'student' | 'instructor' }
  ): Omit<UserDoc, 'passwordHash'> {
    const user = db.users.find(u => u.id === userId);
    if (!user) {
      throw { status: 404, message: 'User profile not found.' };
    }

    if (updates.name !== undefined) user.name = updates.name.trim();
    if (updates.bio !== undefined) user.bio = updates.bio.trim();
    if (updates.avatarUrl !== undefined) user.avatarUrl = updates.avatarUrl.trim();
    if (updates.role !== undefined) user.role = updates.role;

    db.commit();

    // If user's name or avatar updated, update instructor fields across their created courses
    if (updates.name || updates.avatarUrl) {
      db.courses.forEach(c => {
        if (c.instructorId === userId) {
          if (updates.name) c.instructorName = updates.name;
          if (updates.avatarUrl) c.instructorAvatar = updates.avatarUrl;
        }
      });
      db.commit();
    }

    const { passwordHash: _, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }
}
