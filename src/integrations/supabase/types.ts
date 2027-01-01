export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "17.2"
  }
  public: {
    Tables: {
      archives: {
        Row: {
          created_at: string
          id: string
          lessons: string
          owner_id: string
          title: string
          updated_at: string
          year: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          lessons?: string
          owner_id: string
          title?: string
          updated_at?: string
          year?: number
        }
        Update: {
          created_at?: string
          id?: string
          lessons?: string
          owner_id?: string
          title?: string
          updated_at?: string
          year?: number
        }
        Relationships: []
      }
      generated_stories: {
        Row: {
          archive_id: string
          created_at: string
          edited_narrative: string | null
          id: string
          input_snapshot: NonNullable<Json>
          model: string
          output: NonNullable<Json>
          owner_id: string
          prompt_version: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          archive_id: string
          created_at?: string
          edited_narrative?: string | null
          id?: string
          input_snapshot: NonNullable<Json>
          model: string
          output: NonNullable<Json>
          owner_id: string
          prompt_version?: string
          updated_at?: string
        }
        Update: {
          archive_id?: string
          created_at?: string
          edited_narrative?: string | null
          id?: string
          input_snapshot?: NonNullable<Json>
          model?: string
          output?: NonNullable<Json>
          owner_id?: string
          prompt_version?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "generated_stories_archive_id_owner_id_fkey"
            columns: ["archive_id", "owner_id"]
            isOneToOne: false
            referencedRelation: "archives"
            referencedColumns: ["id", "owner_id"]
          },
        ]
      }
      github_imports: {
        Row: {
          archive_id: string
          created_at: string
          id: string
          imported_at: string
          imported_repository_urls: string[]
          owner_id: string
          profile_url: string
          updated_at: string
          username: string
        }
        ComputedFields: never
        Insert: {
          archive_id: string
          created_at?: string
          id?: string
          imported_at?: string
          imported_repository_urls?: string[]
          owner_id: string
          profile_url: string
          updated_at?: string
          username: string
        }
        Update: {
          archive_id?: string
          created_at?: string
          id?: string
          imported_at?: string
          imported_repository_urls?: string[]
          owner_id?: string
          profile_url?: string
          updated_at?: string
          username?: string
        }
        Relationships: [
          {
            foreignKeyName: "github_imports_archive_id_owner_id_fkey"
            columns: ["archive_id", "owner_id"]
            isOneToOne: false
            referencedRelation: "archives"
            referencedColumns: ["id", "owner_id"]
          },
        ]
      }
      goals: {
        Row: {
          archive_id: string
          category: string
          created_at: string
          id: string
          owner_id: string
          progress: number
          target_date: string | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          archive_id: string
          category?: string
          created_at?: string
          id?: string
          owner_id: string
          progress?: number
          target_date?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          archive_id?: string
          category?: string
          created_at?: string
          id?: string
          owner_id?: string
          progress?: number
          target_date?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "goals_archive_id_owner_id_fkey"
            columns: ["archive_id", "owner_id"]
            isOneToOne: false
            referencedRelation: "archives"
            referencedColumns: ["id", "owner_id"]
          },
        ]
      }
      milestones: {
        Row: {
          archive_id: string
          category: string
          created_at: string
          description: string
          evidence_url: string | null
          id: string
          occurred_on: string
          owner_id: string
          source: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          archive_id: string
          category?: string
          created_at?: string
          description?: string
          evidence_url?: string | null
          id?: string
          occurred_on: string
          owner_id: string
          source?: string
          title: string
          updated_at?: string
        }
        Update: {
          archive_id?: string
          category?: string
          created_at?: string
          description?: string
          evidence_url?: string | null
          id?: string
          occurred_on?: string
          owner_id?: string
          source?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "milestones_archive_id_owner_id_fkey"
            columns: ["archive_id", "owner_id"]
            isOneToOne: false
            referencedRelation: "archives"
            referencedColumns: ["id", "owner_id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_url: string
          created_at: string
          display_name: string
          github_username: string
          id: string
          reduce_motion: boolean
          show_tips: boolean
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string
          created_at?: string
          display_name?: string
          github_username?: string
          id: string
          reduce_motion?: boolean
          show_tips?: boolean
          updated_at?: string
        }
        Update: {
          avatar_url?: string
          created_at?: string
          display_name?: string
          github_username?: string
          id?: string
          reduce_motion?: boolean
          show_tips?: boolean
          updated_at?: string
        }
        Relationships: []
      }
      project_technologies: {
        Row: {
          created_at: string
          owner_id: string
          project_id: string
          technology_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          owner_id: string
          project_id: string
          technology_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          owner_id?: string
          project_id?: string
          technology_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "project_technologies_project_id_owner_id_fkey"
            columns: ["project_id", "owner_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id", "owner_id"]
          },
          {
            foreignKeyName: "project_technologies_technology_id_owner_id_fkey"
            columns: ["technology_id", "owner_id"]
            isOneToOne: false
            referencedRelation: "technologies"
            referencedColumns: ["id", "owner_id"]
          },
        ]
      }
      projects: {
        Row: {
          archive_id: string
          created_at: string
          description: string
          end_date: string | null
          id: string
          live_url: string | null
          media_url: string | null
          name: string
          outcomes: string
          owner_id: string
          repository_url: string | null
          role: string
          source: string
          source_url: string | null
          start_date: string | null
          status: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          archive_id: string
          created_at?: string
          description?: string
          end_date?: string | null
          id?: string
          live_url?: string | null
          media_url?: string | null
          name: string
          outcomes?: string
          owner_id: string
          repository_url?: string | null
          role?: string
          source?: string
          source_url?: string | null
          start_date?: string | null
          status?: string | null
          updated_at?: string
        }
        Update: {
          archive_id?: string
          created_at?: string
          description?: string
          end_date?: string | null
          id?: string
          live_url?: string | null
          media_url?: string | null
          name?: string
          outcomes?: string
          owner_id?: string
          repository_url?: string | null
          role?: string
          source?: string
          source_url?: string | null
          start_date?: string | null
          status?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "projects_archive_id_owner_id_fkey"
            columns: ["archive_id", "owner_id"]
            isOneToOne: false
            referencedRelation: "archives"
            referencedColumns: ["id", "owner_id"]
          },
        ]
      }
      public_shares: {
        Row: {
          archive_id: string
          consent_given: boolean
          created_at: string
          display_name: string
          id: string
          milestones: NonNullable<Json>
          narrative: string
          owner_id: string
          projects: NonNullable<Json>
          published_at: string | null
          slug: string
          title: string
          updated_at: string
          year: number
        }
        ComputedFields: never
        Insert: {
          archive_id: string
          consent_given?: boolean
          created_at?: string
          display_name: string
          id?: string
          milestones?: NonNullable<Json>
          narrative?: string
          owner_id: string
          projects?: NonNullable<Json>
          published_at?: string | null
          slug?: string
          title: string
          updated_at?: string
          year?: number
        }
        Update: {
          archive_id?: string
          consent_given?: boolean
          created_at?: string
          display_name?: string
          id?: string
          milestones?: NonNullable<Json>
          narrative?: string
          owner_id?: string
          projects?: NonNullable<Json>
          published_at?: string | null
          slug?: string
          title?: string
          updated_at?: string
          year?: number
        }
        Relationships: [
          {
            foreignKeyName: "public_shares_archive_id_owner_id_fkey"
            columns: ["archive_id", "owner_id"]
            isOneToOne: false
            referencedRelation: "archives"
            referencedColumns: ["id", "owner_id"]
          },
        ]
      }
      technologies: {
        Row: {
          created_at: string
          id: string
          name: string
          owner_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          name: string
          owner_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          owner_id?: string
          updated_at?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
