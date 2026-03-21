// Minimal storage - no DB needed for narrative generation
// All logic is stateless and runs per-request

export interface IStorage {}

export class MemoryStorage implements IStorage {}

export const storage = new MemoryStorage();
