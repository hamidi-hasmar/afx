export type TemporaryData = {
  username: string;
  hashedPassword: string;
  timestamp: number;
  secureWord: string;
  issuedAt: number;
  expired: boolean;
  mfaCode?: string;
  mfaIssuedAt?: number;
  mfaAttempts?: number; 
};

declare global {
  var dB: TemporaryData[] | undefined;
}

export const dB: TemporaryData[] = global.dB || [];
if (!global.dB) global.dB = dB;
