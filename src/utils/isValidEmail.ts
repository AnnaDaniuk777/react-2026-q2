export function isValidEmail(value: string): boolean {
  if (!value) return false;

  const parts = value.split('@');
  if (parts.length !== 2) return false;

  const [local, domain] = parts;
  if (local.length === 0) return false;
  if (!domain.includes('.')) return false;

  const labels = domain.split('.');
  return labels.every((label) => label.length > 0);
}
