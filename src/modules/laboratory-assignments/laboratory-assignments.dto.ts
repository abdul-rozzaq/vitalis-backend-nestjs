import { ArrayMinSize, IsBoolean, IsOptional, IsUUID } from "class-validator";

export class CreateLaboratoryAssignmentDto {
  @IsUUID()
  userId: string;

  @IsUUID("4", { each: true })
  @ArrayMinSize(1)
  laboratoryIds: string[];

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}

export class UpdateLaboratoryAssignmentDto {
  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}
