import { Injectable } from "@nestjs/common";
import { Prisma } from "../../generated/prisma/client";
import { PatientsRepository } from "./patients.repository";

type PatientLocation = { districtId?: string | null; country?: string | null; city?: string | null };

// Bemor yo O'zbekiston tumaniga, yo chet el davlatiga tegishli — ikkalasi birga saqlanmaydi
export function normalizeLocation<T extends object>(data: T): T & PatientLocation {
  const { country, districtId } = data as PatientLocation;
  if (country) return { ...data, districtId: null };
  if (districtId || country === null) return { ...data, country: null, city: null };
  return data;
}

@Injectable()
export class PatientsService {
  constructor(private readonly repository: PatientsRepository) {}

  async getTimeline(id: string, userId: string, isDoctor: boolean) {
    return this.repository.getTimeline(id, userId, isDoctor);
  }

  async list(
    userId: string,
    isDoctor: boolean,
    search?: string,
    excludeOccupied?: boolean,
    sourceId?: string
  ) {
    return this.repository.list(userId, isDoctor, search, excludeOccupied, sourceId);
  }

  async retrieve(id: string, userId: string, isDoctor: boolean) {
    return this.repository.retrieve(id, userId, isDoctor);
  }

  async create(data: Prisma.PatientCreateInput) {
    return this.repository.create(normalizeLocation(data));
  }

  async update(id: string, data: Prisma.PatientUpdateInput) {
    return this.repository.update(id, normalizeLocation(data));
  }

  async delete(id: string) {
    return this.repository.delete(id);
  }
}