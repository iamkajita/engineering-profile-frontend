export interface Engineer {
  id?: number;                    // ① 新規登録時は不要
  name: string;                   // ② NOT NULL → 必須
  department: string;             // ③ NOT NULL → 必須
  project?: string;               // ④ DEFAULT '待機中' → 省略可
  skillLevel?: string;            // ⑤ NULL許可 → 省略可
  yearsOfExperience?: number;     // ⑥ NULL許可 → 省略可
  note?: string;                  // ⑦ TEXT (NULL許可) → 省略可
}