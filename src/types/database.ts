// Auto-generated Supabase database types (extend as schema evolves)

export interface Database {
  public: {
    Tables: {
      families: {
        Row: {
          id: string;
          name: string;
          childcare_arrangements: string | null;
          pressure_points: string[] | null;
          household_priorities: string[] | null;
          created_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["families"]["Row"], "id" | "created_at"> & { id?: string };
        Update: Partial<Database["public"]["Tables"]["families"]["Insert"]>;
      };
      family_members: {
        Row: {
          id: string;
          family_id: string;
          user_id: string | null;
          name: string;
          role: "partner_1" | "partner_2" | "other";
          email: string | null;
          work_pattern: string | null;
          created_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["family_members"]["Row"], "id" | "created_at"> & { id?: string };
        Update: Partial<Database["public"]["Tables"]["family_members"]["Insert"]>;
      };
      children: {
        Row: {
          id: string;
          family_id: string;
          name: string | null;
          date_of_birth: string | null;
          created_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["children"]["Row"], "id" | "created_at"> & { id?: string };
        Update: Partial<Database["public"]["Tables"]["children"]["Insert"]>;
      };
      cards: {
        Row: {
          id: string;
          deck: string;
          suit: string;
          cluster: string;
          card_name: string;
          is_child_focused: boolean;
          default_msc_prompt: string | null;
          description: string | null;
          created_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["cards"]["Row"], "id" | "created_at"> & { id?: string };
        Update: Partial<Database["public"]["Tables"]["cards"]["Insert"]>;
      };
      family_cards: {
        Row: {
          id: string;
          family_id: string;
          card_id: string;
          owner_id: string | null;
          backup_owner_id: string | null;
          status: "active" | "paused" | "needs_review";
          msc: string | null;
          conception_owned: boolean;
          planning_owned: boolean;
          execution_owned: boolean;
          review_frequency: "weekly" | "monthly" | "quarterly";
          next_review_date: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["family_cards"]["Row"], "id" | "created_at" | "updated_at"> & { id?: string };
        Update: Partial<Database["public"]["Tables"]["family_cards"]["Insert"]>;
      };
      check_ins: {
        Row: {
          id: string;
          family_id: string;
          week_start: string;
          completed_at: string | null;
          overall_stress_score: number | null;
          fairness_score: number | null;
          relationship_score: number | null;
          notes: string | null;
          created_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["check_ins"]["Row"], "id" | "created_at"> & { id?: string };
        Update: Partial<Database["public"]["Tables"]["check_ins"]["Insert"]>;
      };
      check_in_responses: {
        Row: {
          id: string;
          check_in_id: string;
          member_id: string;
          question: string;
          response: string | null;
          score: number | null;
          created_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["check_in_responses"]["Row"], "id" | "created_at"> & { id?: string };
        Update: Partial<Database["public"]["Tables"]["check_in_responses"]["Insert"]>;
      };
      ai_recommendations: {
        Row: {
          id: string;
          family_id: string;
          recommendation_type: string;
          title: string;
          body: string;
          related_card_id: string | null;
          status: "new" | "read" | "acted" | "dismissed";
          created_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["ai_recommendations"]["Row"], "id" | "created_at"> & { id?: string };
        Update: Partial<Database["public"]["Tables"]["ai_recommendations"]["Insert"]>;
      };
    };
  };
}
