import { Injectable, NotFoundException } from "@nestjs/common";
import { CreateLaboratoryAssignmentDto, UpdateLaboratoryAssignmentDto } from "./laboratory-assignments.dto";
import { LaboratoryAssignmentsRepository } from "./laboratory-assignments.repository";

@Injectable()
export class LaboratoryAssignmentsService {
  constructor(private readonly repo: LaboratoryAssignmentsRepository) {}

  findAll(filters: { laboratoryId?: string; userId?: string; isActive?: boolean }) {
    return this.repo.findAll(filters);
  }

  async findById(id: string) {
    const a = await this.repo.findById(id);
    if (!a) throw new NotFoundException("Laboratory assignment not found");
    return a;
  }

  async create(dto: CreateLaboratoryAssignmentDto) {
    const laboratoryIds = [...new Set(dto.laboratoryIds)];
    const result = await this.repo.createMany(
      laboratoryIds.map((laboratoryId) => ({ userId: dto.userId, laboratoryId, isActive: dto.isActive })),
    );
    return { assigned: result.count, requested: laboratoryIds.length };
  }

  async update(id: string, dto: UpdateLaboratoryAssignmentDto) {
    await this.findById(id);
    return this.repo.update(id, dto);
  }

  async delete(id: string) {
    await this.findById(id);
    return this.repo.delete(id);
  }
}
