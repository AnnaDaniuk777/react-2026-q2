export interface PasswordChecks {
  hasNumber: boolean;
  hasUppercase: boolean;
  hasLowercase: boolean;
  hasSpecial: boolean;
}

export type PasswordStrength = 'empty' | 'weak' | 'medium' | 'strong';

const SPECIAL_CHARACTERS = '!@#$%^&*()_+-=[]{};:\'",.<>/?\\|`~';

function isDigit(char: string): boolean {
  return char >= '0' && char <= '9';
}

function isUppercase(char: string): boolean {
  return char !== char.toLowerCase() && char === char.toUpperCase();
}

function isLowercase(char: string): boolean {
  return char !== char.toUpperCase() && char === char.toLowerCase();
}

function isSpecial(char: string): boolean {
  return SPECIAL_CHARACTERS.includes(char);
}

export function getPasswordChecks(password: string): PasswordChecks {
  const checks: PasswordChecks = {
    hasNumber: false,
    hasUppercase: false,
    hasLowercase: false,
    hasSpecial: false,
  };

  for (const char of password) {
    if (isDigit(char)) checks.hasNumber = true;
    else if (isUppercase(char)) checks.hasUppercase = true;
    else if (isLowercase(char)) checks.hasLowercase = true;
    else if (isSpecial(char)) checks.hasSpecial = true;
  }

  return checks;
}

export function countSatisfied(checks: PasswordChecks): number {
  return Object.values(checks).filter(Boolean).length;
}

export function getPasswordStrength(password: string): PasswordStrength {
  if (password.length === 0) return 'empty';

  const score = countSatisfied(getPasswordChecks(password));

  if (score <= 1) return 'weak';
  if (score <= 3) return 'medium';
  return 'strong';
}
