export interface IStorage {
  // Add any custom storage methods here if needed
}

export class MemStorage implements IStorage {
  constructor() {}
}

export const storage = new MemStorage();
