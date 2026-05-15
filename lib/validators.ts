import { z } from "zod";

export const advisorySchema = z.object({
  clientId: z.string().min(2),
  stockName: z.string().min(1),
  signal: z.enum(["BUY", "SELL", "HOLD"]),
  entryPrice: z.coerce.number().positive(),
  targetPrice: z.coerce.number().positive(),
  stopLoss: z.coerce.number().positive(),
  riskLevel: z.enum(["LOW", "MEDIUM", "HIGH"]),
  notes: z.string().max(2000).optional()
});
