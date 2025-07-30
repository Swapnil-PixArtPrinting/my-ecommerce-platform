import { validate } from 'class-validator';

export async function validateData<T extends object>(data: T): Promise<string[]> {
  const errors = await validate(data);
  if (errors.length > 0) {
    return errors.map(error => 
      Object.values(error.constraints || {}).join(', ')
    );
  }
  return [];
}

export class ValidationError extends Error {
  constructor(errors: string[]) {
    super(errors.join('; '));
    this.name = 'ValidationError';
  }
}

export async function validateAndThrow<T extends object>(data: T): Promise<void> {
  const errors = await validateData(data);
  if (errors.length > 0) {
    throw new ValidationError(errors);
  }
}
