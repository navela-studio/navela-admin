export function onlyDigits(value: string) {
  return value.replace(/\D/g, "");
}

function cpfDigit(nums: number[]) {
  const factor = nums.length + 1;
  let sum = 0;
  for (let i = 0; i < nums.length; i += 1) {
    sum += nums[i]! * (factor - i);
  }
  const mod = (sum * 10) % 11;
  return mod === 10 ? 0 : mod;
}

export function cpfFromBase(base9: string) {
  const digits = onlyDigits(base9).slice(0, 9).split("").map(Number);
  if (digits.length !== 9) {
    throw new Error("CPF base must have 9 digits");
  }
  const d1 = cpfDigit(digits);
  const d2 = cpfDigit([...digits, d1]);
  return [...digits, d1, d2].join("");
}

export function isValidCpf(value: string) {
  const digits = onlyDigits(value);
  if (digits.length !== 11 || /^(\d)\1+$/.test(digits)) return false;
  const nums = digits.split("").map(Number);
  return cpfDigit(nums.slice(0, 9)) === nums[9] && cpfDigit(nums.slice(0, 10)) === nums[10];
}

export function maskCpf(value: string) {
  const d = onlyDigits(value).slice(0, 11);
  if (d.length <= 3) return d;
  if (d.length <= 6) return `${d.slice(0, 3)}.${d.slice(3)}`;
  if (d.length <= 9) return `${d.slice(0, 3)}.${d.slice(3, 6)}.${d.slice(6)}`;
  return `${d.slice(0, 3)}.${d.slice(3, 6)}.${d.slice(6, 9)}-${d.slice(9)}`;
}

const CNPJ_WEIGHTS_1 = [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
const CNPJ_WEIGHTS_2 = [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];

function cnpjDigit(nums: number[], weights: number[]) {
  let sum = 0;
  for (let i = 0; i < weights.length; i += 1) {
    sum += nums[i]! * weights[i]!;
  }
  const mod = sum % 11;
  return mod < 2 ? 0 : 11 - mod;
}

export function cnpjFromBase(base12: string) {
  const digits = onlyDigits(base12).slice(0, 12).split("").map(Number);
  if (digits.length !== 12) {
    throw new Error("CNPJ base must have 12 digits");
  }
  const d1 = cnpjDigit(digits, CNPJ_WEIGHTS_1);
  const d2 = cnpjDigit([...digits, d1], CNPJ_WEIGHTS_2);
  return [...digits, d1, d2].join("");
}

export function isValidCnpj(value: string) {
  const digits = onlyDigits(value);
  if (digits.length !== 14 || /^(\d)\1+$/.test(digits)) return false;
  const nums = digits.split("").map(Number);
  return (
    cnpjDigit(nums.slice(0, 12), CNPJ_WEIGHTS_1) === nums[12] &&
    cnpjDigit(nums.slice(0, 13), CNPJ_WEIGHTS_2) === nums[13]
  );
}

export function maskCnpj(value: string) {
  const d = onlyDigits(value).slice(0, 14);
  if (d.length <= 2) return d;
  if (d.length <= 5) return `${d.slice(0, 2)}.${d.slice(2)}`;
  if (d.length <= 8) return `${d.slice(0, 2)}.${d.slice(2, 5)}.${d.slice(5)}`;
  if (d.length <= 12) {
    return `${d.slice(0, 2)}.${d.slice(2, 5)}.${d.slice(5, 8)}/${d.slice(8)}`;
  }
  return `${d.slice(0, 2)}.${d.slice(2, 5)}.${d.slice(5, 8)}/${d.slice(8, 12)}-${d.slice(12)}`;
}

export function maskCep(value: string) {
  const d = onlyDigits(value).slice(0, 8);
  if (d.length <= 5) return d;
  return `${d.slice(0, 5)}-${d.slice(5)}`;
}

export function isCompleteCep(value: string) {
  return onlyDigits(value).length === 8;
}

export function maskPhoneBr(value: string) {
  const d = onlyDigits(value).slice(0, 11);
  if (d.length === 0) return "";
  if (d.length < 3) return `(${d}`;
  if (d.length < 7) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

export function isValidPhoneBr(value: string) {
  const d = onlyDigits(value);
  if (d.length !== 10 && d.length !== 11) return false;
  const ddd = Number(d.slice(0, 2));
  if (ddd < 11 || ddd > 99) return false;
  if (d.length === 11 && d[2] !== "9") return false;
  if (d.length === 10 && !"2345".includes(d[2] ?? "")) return false;
  return true;
}

export function formatDigitableLine(digits: string) {
  const d = onlyDigits(digits).padEnd(47, "0").slice(0, 47);
  return `${d.slice(0, 5)}.${d.slice(5, 10)} ${d.slice(10, 15)}.${d.slice(15, 21)} ${d.slice(21, 26)}.${d.slice(26, 32)} ${d.slice(32, 33)} ${d.slice(33)}`;
}
