import { type User, type InsertUser, type Tip, type InsertTip, type UserProgress, type InsertUserProgress, type Favorite, type InsertFavorite, type Achievement, type InsertAchievement } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getTips(): Promise<Tip[]>;
  getTipsByCategory(category: string): Promise<Tip[]>;
  createTip(tip: InsertTip): Promise<Tip>;
  
  getUserProgress(userId: string): Promise<UserProgress | undefined>;
  updateUserProgress(userId: string, progress: Partial<InsertUserProgress>): Promise<UserProgress>;
  
  getFavorites(userId: string): Promise<Favorite[]>;
  addFavorite(favorite: InsertFavorite): Promise<Favorite>;
  removeFavorite(userId: string, tipId: string): Promise<void>;
  
  getAchievements(userId: string): Promise<Achievement[]>;
  addAchievement(achievement: InsertAchievement): Promise<Achievement>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private tips: Map<string, Tip>;
  private userProgress: Map<string, UserProgress>;
  private favorites: Map<string, Favorite>;
  private achievements: Map<string, Achievement>;

  constructor() {
    this.users = new Map();
    this.tips = new Map();
    this.userProgress = new Map();
    this.favorites = new Map();
    this.achievements = new Map();
    
    // Initialize with comprehensive tip database
    this.initializeTips();
  }

  private initializeTips() {
    const tipsData = [
      // Time Management
      { content: "Use the 2-minute rule: If a task takes less than 2 minutes, do it immediately instead of adding it to your to-do list.", category: "time-management" },
      { content: "Try the Pomodoro Technique: Work for 25 minutes, then take a 5-minute break. Repeat 4 times, then take a longer break.", category: "time-management" },
      { content: "Use time blocking: Schedule specific time slots for different types of work in your calendar.", category: "time-management" },
      { content: "Prepare tomorrow's priorities today before you finish work to hit the ground running.", category: "time-management" },
      { content: "Set artificial deadlines before real ones to create urgency and avoid last-minute stress.", category: "time-management" },
      { content: "Use the Eisenhower Matrix: Categorize tasks by urgent/important to focus on what matters most.", category: "time-management" },
      { content: "Schedule your most challenging work during your natural energy peaks throughout the day.", category: "time-management" },
      
      // Focus
      { content: "Eliminate distractions: Put your phone in another room or use website blockers during focused work time.", category: "focus" },
      { content: "Batch similar tasks together to minimize context switching and maximize focus.", category: "focus" },
      { content: "Take a 5-minute walk between meetings to reset your mind and improve focus.", category: "focus" },
      { content: "Use the 'Rule of 3': Focus on only 3 major tasks per day to avoid overwhelming yourself.", category: "focus" },
      { content: "Create a dedicated workspace that signals to your brain it's time to focus.", category: "focus" },
      { content: "Practice the 20-20-20 rule: Every 20 minutes, look at something 20 feet away for 20 seconds.", category: "focus" },
      
      // Habits
      { content: "Use the 'two-day rule' for habits: never allow yourself to skip a habit two days in a row.", category: "habits" },
      { content: "Start with micro-habits: Make them so small they're impossible to fail at.", category: "habits" },
      { content: "Stack new habits on existing ones: Link what you want to do with what you already do.", category: "habits" },
      { content: "Track your habits visually with a simple calendar or app to maintain momentum.", category: "habits" },
      { content: "Focus on identity-based habits: Instead of 'I want to run,' think 'I am a runner.'", category: "habits" },
      
      // Organization
      { content: "Keep your workspace clean and organized to reduce mental clutter and improve focus.", category: "organization" },
      { content: "Use templates for repetitive work like emails, reports, or presentations to save time.", category: "organization" },
      { content: "Implement a weekly review system to plan ahead and stay organized.", category: "organization" },
      { content: "Create designated spaces for everything to reduce time spent looking for items.", category: "organization" },
      { content: "Use the 'one-touch rule': Handle emails and documents only once when possible.", category: "organization" },
      
      // Wellness
      { content: "Take regular breaks to maintain focus and prevent burnout throughout the day.", category: "wellness" },
      { content: "Practice saying 'no' to commitments that don't align with your priorities and goals.", category: "wellness" },
      { content: "Stay hydrated throughout the day to maintain energy and cognitive function.", category: "wellness" },
      { content: "Get 7-9 hours of quality sleep to optimize your productivity and decision-making.", category: "wellness" },
      { content: "Take short power naps (10-20 minutes) to boost afternoon energy and alertness.", category: "wellness" },
      
      // Technology
      { content: "Use keyboard shortcuts to speed up repetitive computer tasks and save time.", category: "technology" },
      { content: "Automate recurring tasks wherever possible to free up mental energy for important work.", category: "technology" },
      { content: "Set up email filters and labels to automatically organize your inbox.", category: "technology" },
      { content: "Use productivity apps that integrate with your existing workflow and tools.", category: "technology" },
      { content: "Enable 'Do Not Disturb' modes on devices during focused work sessions.", category: "technology" }
    ];

    tipsData.forEach(tipData => {
      const tip: Tip = {
        id: randomUUID(),
        content: tipData.content,
        category: tipData.category,
        createdAt: new Date()
      };
      this.tips.set(tip.id, tip);
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    
    // Initialize user progress
    const progressId = randomUUID();
    const progress: UserProgress = {
      id: progressId,
      userId: id,
      tipsRead: 0,
      streak: 0,
      implemented: 0,
      lastActivity: new Date()
    };
    this.userProgress.set(id, progress);
    
    return user;
  }

  async getTips(): Promise<Tip[]> {
    return Array.from(this.tips.values());
  }

  async getTipsByCategory(category: string): Promise<Tip[]> {
    return Array.from(this.tips.values()).filter(tip => tip.category === category);
  }

  async createTip(insertTip: InsertTip): Promise<Tip> {
    const id = randomUUID();
    const tip: Tip = { ...insertTip, id, createdAt: new Date() };
    this.tips.set(id, tip);
    return tip;
  }

  async getUserProgress(userId: string): Promise<UserProgress | undefined> {
    return this.userProgress.get(userId);
  }

  async updateUserProgress(userId: string, progressUpdate: Partial<InsertUserProgress>): Promise<UserProgress> {
    const existing = this.userProgress.get(userId);
    const updated: UserProgress = {
      id: existing?.id || randomUUID(),
      userId,
      tipsRead: progressUpdate.tipsRead ?? existing?.tipsRead ?? 0,
      streak: progressUpdate.streak ?? existing?.streak ?? 0,
      implemented: progressUpdate.implemented ?? existing?.implemented ?? 0,
      lastActivity: new Date()
    };
    this.userProgress.set(userId, updated);
    return updated;
  }

  async getFavorites(userId: string): Promise<Favorite[]> {
    return Array.from(this.favorites.values()).filter(fav => fav.userId === userId);
  }

  async addFavorite(insertFavorite: InsertFavorite): Promise<Favorite> {
    const id = randomUUID();
    const favorite: Favorite = { 
      id, 
      userId: insertFavorite.userId || null,
      tipId: insertFavorite.tipId || null,
      createdAt: new Date() 
    };
    this.favorites.set(id, favorite);
    return favorite;
  }

  async removeFavorite(userId: string, tipId: string): Promise<void> {
    for (const [id, favorite] of Array.from(this.favorites.entries())) {
      if (favorite.userId === userId && favorite.tipId === tipId) {
        this.favorites.delete(id);
        break;
      }
    }
  }

  async getAchievements(userId: string): Promise<Achievement[]> {
    return Array.from(this.achievements.values()).filter(achievement => achievement.userId === userId);
  }

  async addAchievement(insertAchievement: InsertAchievement): Promise<Achievement> {
    const id = randomUUID();
    const achievement: Achievement = { 
      id, 
      userId: insertAchievement.userId || null,
      name: insertAchievement.name,
      description: insertAchievement.description,
      icon: insertAchievement.icon,
      unlockedAt: new Date() 
    };
    this.achievements.set(id, achievement);
    return achievement;
  }
}

export const storage = new MemStorage();
