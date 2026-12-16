import { IsString, IsNotEmpty, IsOptional, MaxLength, IsEnum, IsDateString, IsUUID, Matches } from "class-validator";

// O'zbek raqami (+998 va 9 raqam) yoki istalgan boshqa davlatning xalqaro (E.164) raqami
export const PATIENT_PHONE_REGEX = /^\+(998\d{9}|(?!998)[1-9]\d{6,14})$/;
const PHONE_MESSAGE = "Telefon raqam xalqaro formatda bo'lishi kerak (masalan: +998901234567 yoki +77011234567)";

export enum Gender {
  MALE = "male",
  FEMALE = "female",
}

export enum DocumentType {
  PASSPORT = "PASSPORT",
  BIRTH_CERTIFICATE = "BIRTH_CERTIFICATE",
  FOREIGN_PASSPORT = "FOREIGN_PASSPORT",
  RESIDENCE_PERMIT = "RESIDENCE_PERMIT",
}

export enum BloodType {
  O_POSITIVE = "O_POSITIVE",
  O_NEGATIVE = "O_NEGATIVE",
  A_POSITIVE = "A_POSITIVE",
  A_NEGATIVE = "A_NEGATIVE",
  B_POSITIVE = "B_POSITIVE",
  B_NEGATIVE = "B_NEGATIVE",
  AB_POSITIVE = "AB_POSITIVE",
  AB_NEGATIVE = "AB_NEGATIVE",
}

export class CreatePatientDto {
  @IsString()
  @MaxLength(64)
  first_name: string;

  @IsString()
  @MaxLength(64)
  last_name: string;

  @IsOptional()
  @IsString()
  @Matches(PATIENT_PHONE_REGEX, { message: PHONE_MESSAGE })
  phone_number?: string | null;

  @IsEnum(Gender)
  gender: Gender;

  @IsDateString()
  birth_date: string;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  address?: string | null;

  @IsUUID()
  sourceId: string;

  @IsOptional()
  @IsEnum(BloodType)
  blood_type?: BloodType | null;

  @IsOptional()
  @IsEnum(DocumentType)
  document_type?: DocumentType | null;

  @IsOptional()
  @IsString()
  @MaxLength(10)
  document_series?: string | null;

  @IsOptional()
  @IsString()
  @MaxLength(20)
  document_number?: string | null;

  @IsOptional()
  @IsString()
  @Matches(/^\d{14}$/, { message: "PINFL must be exactly 14 digits" })
  pinfl?: string | null;

  @IsOptional()
  @IsUUID()
  districtId?: string | null;

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  @MaxLength(64)
  country?: string | null;

  @IsOptional()
  @IsString()
  @MaxLength(128)
  city?: string | null;
}

export class UpdatePatientDto {
  @IsOptional()
  @IsString()
  @MaxLength(64)
  first_name?: string;

  @IsOptional()
  @IsString()
  @MaxLength(64)
  last_name?: string;

  @IsOptional()
  @IsString()
  @Matches(PATIENT_PHONE_REGEX, { message: PHONE_MESSAGE })
  phone_number?: string | null;

  @IsOptional()
  @IsEnum(Gender)
  gender?: Gender;

  @IsOptional()
  @IsDateString()
  birth_date?: string | null;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  address?: string | null;

  @IsOptional()
  @IsUUID()
  sourceId?: string | null;

  @IsOptional()
  @IsEnum(BloodType)
  blood_type?: BloodType | null;

  @IsOptional()
  @IsEnum(DocumentType)
  document_type?: DocumentType | null;

  @IsOptional()
  @IsString()
  @MaxLength(10)
  document_series?: string | null;

  @IsOptional()
  @IsString()
  @MaxLength(20)
  document_number?: string | null;

  @IsOptional()
  @IsString()
  @Matches(/^\d{14}$/, { message: "PINFL must be exactly 14 digits" })
  pinfl?: string | null;

  @IsOptional()
  @IsUUID()
  districtId?: string | null;

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  @MaxLength(64)
  country?: string | null;

  @IsOptional()
  @IsString()
  @MaxLength(128)
  city?: string | null;
}
