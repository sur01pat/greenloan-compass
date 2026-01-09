export type ESGCategory = "GREEN" | "TRANSITION" | "NON_GREEN";

export interface ESGScore {
  score: number;      // 0 – 100
  category: ESGCategory;
}
