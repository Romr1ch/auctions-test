import { ValidationError, ValidationProblem } from '@/openapi/Api'

export const createValidationProblem = (errors: ValidationError[]): ValidationProblem => ({
  code: 'validation_failed',
  title: 'Ошибка валидации',
  message: 'Запрос содержит некорректные поля.',
  errors,
})
