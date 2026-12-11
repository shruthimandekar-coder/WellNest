import type { campNames } from "@/lib/camps";

type RegistrationStatus = "Pending" | "Approved" | "Rejected";
type RegistrationRow = {
  id: number;
  full_name: string;
  email: string;
  phone: string;
  age: number;
  gender: "Male" | "Female" | "Other";
  camp_name: (typeof campNames)[number];
  status: RegistrationStatus;
  access_token: string;
};

export type Database = {
  public: {
    Tables: {
      register: {
        Row: RegistrationRow;
        Insert: Omit<RegistrationRow, "id"> & { id?: number };
        Update: Partial<Omit<RegistrationRow, "id">>;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
