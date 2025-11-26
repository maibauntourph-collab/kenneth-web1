import { type User, type InsertUser, type Profile, type InsertProfile, type Portfolio, type InsertPortfolio, type ContactMessage, type InsertContactMessage } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Profile operations
  getProfile(): Promise<Profile | undefined>;
  updateProfile(profile: InsertProfile): Promise<Profile>;
  
  // Portfolio operations
  getPortfolios(onlyPublished?: boolean): Promise<Portfolio[]>;
  getPortfolio(id: string): Promise<Portfolio | undefined>;
  createPortfolio(portfolio: InsertPortfolio): Promise<Portfolio>;
  updatePortfolio(id: string, portfolio: Partial<InsertPortfolio>): Promise<Portfolio | undefined>;
  deletePortfolio(id: string): Promise<boolean>;
  
  // Contact message operations
  createContactMessage(message: InsertContactMessage): Promise<ContactMessage>;
  getContactMessages(): Promise<ContactMessage[]>;
  markMessageAsRead(id: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private profiles: Map<string, Profile>;
  private portfolios: Map<string, Portfolio>;
  private contactMessages: Map<string, ContactMessage>;

  constructor() {
    this.users = new Map();
    this.profiles = new Map();
    this.portfolios = new Map();
    this.contactMessages = new Map();
    
    // Initialize with default data
    this.initializeData();
  }

  private initializeData() {
    // Create default admin user
    const adminId = randomUUID();
    const admin: User = {
      id: adminId,
      username: "admin",
      email: "ceo@mybaun.com",
      password: "$2b$10$hashedPassword", // In real app, this would be properly hashed
      name: "박광섭",
      role: "admin",
      createdAt: new Date(),
    };
    this.users.set(adminId, admin);

    // Create default profile
    const profileId = randomUUID();
    const profile: Profile = {
      id: profileId,
      userId: adminId,
      title: "Cruise Travel Specialist · Product/Content Strategist · TravelTech Advisor",
      summary: "15년+ 크루즈 운영, 항구 물류, 온보드 에스코트, B2B/B2C 영업, OTA/플랫폼 개발 경험을 보유한 크루즈 여행 전문가입니다. 크루즈 도메인 전문성, 트래블테크 제품 전략, GPS 오프라인 가이드 시스템 아키텍처를 결합한 하이브리드 역량을 갖추고 있습니다.",
      location: "Korea / Cebu",
      contactEmail: "ceo@mybaun.com",
      phone: "+82-10-1234-5678",
      linkedin: "https://linkedin.com/in/kenneth-park",
      resumeUrl: "/resume.pdf",
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.profiles.set(profileId, profile);

    // Create sample portfolios
    const portfolios = [
      {
        id: randomUUID(),
        title: "아시아 크루즈 연합 구축",
        titleEn: "Building Asian Cruise Alliance",
        description: "아시아 주요 크루즈 회사들과의 전략적 파트너십을 통해 통합 예약 시스템과 공동 마케팅 플랫폼을 구축했습니다.",
        descriptionEn: "Established an integrated booking system and collaborative marketing platform through strategic partnerships with major Asian cruise companies.",
        year: 2023,
        imageUrl: "https://images.unsplash.com/photo-1521791136064-7986c2920216",
        technologies: ["크루즈", "파트너십", "플랫폼"],
        technologiesEn: ["Cruise", "Partnership", "Platform"],
        isPublished: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: randomUUID(),
        title: "스마트 물류 시스템",
        titleEn: "Smart Logistics System",
        description: "AI 기반 해상 물류 최적화 시스템을 개발하여 운송비를 30% 절감하고 배송 시간을 단축했습니다.",
        descriptionEn: "Developed an AI-powered maritime logistics optimization system, reducing shipping costs by 30% and shortening delivery times.",
        year: 2022,
        imageUrl: "https://images.unsplash.com/photo-1586953293164-c8799c7cf6c8",
        technologies: ["AI", "물류", "최적화"],
        technologiesEn: ["AI", "Logistics", "Optimization"],
        isPublished: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: randomUUID(),
        title: "그린 쉬핑 이니셔티브",
        titleEn: "Green Shipping Initiative",
        description: "친환경 연료 전환과 탄소 배출 감소를 위한 업계 최초의 종합 환경 관리 프로그램을 도입했습니다.",
        descriptionEn: "Implemented the industry's first comprehensive environmental management program for eco-friendly fuel transition and carbon emission reduction.",
        year: 2021,
        imageUrl: "https://images.unsplash.com/photo-1540979388789-6cee28a1cdc9",
        technologies: ["친환경", "탄소중립", "혁신"],
        technologiesEn: ["Eco-Friendly", "Carbon Neutral", "Innovation"],
        isPublished: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ];
    
    portfolios.forEach(portfolio => {
      this.portfolios.set(portfolio.id, portfolio);
    });
  }

  // User operations
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.email === email);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = {
      ...insertUser,
      id,
      role: insertUser.role || "user",
      createdAt: new Date(),
    };
    this.users.set(id, user);
    return user;
  }

  // Profile operations
  async getProfile(): Promise<Profile | undefined> {
    return Array.from(this.profiles.values())[0]; // Get the first (and only) profile
  }

  async updateProfile(profileUpdate: InsertProfile): Promise<Profile> {
    const existing = Array.from(this.profiles.values())[0];
    if (!existing) {
      const id = randomUUID();
      const profile: Profile = {
        ...profileUpdate,
        id,
        linkedin: profileUpdate.linkedin || null,
        resumeUrl: profileUpdate.resumeUrl || null,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      this.profiles.set(id, profile);
      return profile;
    }
    
    const updated: Profile = {
      ...existing,
      ...profileUpdate,
      updatedAt: new Date(),
    };
    this.profiles.set(existing.id, updated);
    return updated;
  }

  // Portfolio operations
  async getPortfolios(onlyPublished = false): Promise<Portfolio[]> {
    const portfolios = Array.from(this.portfolios.values());
    return onlyPublished ? portfolios.filter(p => p.isPublished) : portfolios;
  }

  async getPortfolio(id: string): Promise<Portfolio | undefined> {
    return this.portfolios.get(id);
  }

  async createPortfolio(insertPortfolio: InsertPortfolio): Promise<Portfolio> {
    const id = randomUUID();
    const portfolio: Portfolio = {
      ...insertPortfolio,
      id,
      imageUrl: insertPortfolio.imageUrl || null,
      technologies: insertPortfolio.technologies || null,
      isPublished: insertPortfolio.isPublished ?? true,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.portfolios.set(id, portfolio);
    return portfolio;
  }

  async updatePortfolio(id: string, portfolioUpdate: Partial<InsertPortfolio>): Promise<Portfolio | undefined> {
    const existing = this.portfolios.get(id);
    if (!existing) return undefined;
    
    const updated: Portfolio = {
      ...existing,
      ...portfolioUpdate,
      updatedAt: new Date(),
    };
    this.portfolios.set(id, updated);
    return updated;
  }

  async deletePortfolio(id: string): Promise<boolean> {
    return this.portfolios.delete(id);
  }

  // Contact message operations
  async createContactMessage(insertMessage: InsertContactMessage): Promise<ContactMessage> {
    const id = randomUUID();
    const message: ContactMessage = {
      ...insertMessage,
      id,
      company: insertMessage.company || null,
      isRead: false,
      createdAt: new Date(),
    };
    this.contactMessages.set(id, message);
    return message;
  }

  async getContactMessages(): Promise<ContactMessage[]> {
    return Array.from(this.contactMessages.values()).sort(
      (a, b) => b.createdAt!.getTime() - a.createdAt!.getTime()
    );
  }

  async markMessageAsRead(id: string): Promise<boolean> {
    const message = this.contactMessages.get(id);
    if (!message) return false;
    
    message.isRead = true;
    this.contactMessages.set(id, message);
    return true;
  }
}

export const storage = new MemStorage();
