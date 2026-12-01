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
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      categories: {
        Row: {
          created_at: string
          id: string
          is_available: boolean
          name: string | null
          slug: string | null
          sort_order: number
          tenant_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          is_available?: boolean
          name?: string | null
          slug?: string | null
          sort_order?: number
          tenant_id?: string
        }
        Update: {
          created_at?: string
          id?: string
          is_available?: boolean
          name?: string | null
          slug?: string | null
          sort_order?: number
          tenant_id?: string
        }
        Relationships: []
      }
      extras: {
        Row: {
          created_at: string
          id: number
          is_available: boolean
          name: string
          price: number
          tenant_id: string
        }
        Insert: {
          created_at?: string
          id?: number
          is_available?: boolean
          name: string
          price?: number
          tenant_id?: string
        }
        Update: {
          created_at?: string
          id?: number
          is_available?: boolean
          name?: string
          price?: number
          tenant_id?: string
        }
        Relationships: []
      }
      offers: {
        Row: {
          created_at: string
          description: string | null
          id: number
          is_available: boolean
          price: string | null
          tenant_id: string
          title: string | null
        }
        Insert: {
          created_at?: string
          description?: string | null
          id?: number
          is_available?: boolean
          price?: string | null
          tenant_id?: string
          title?: string | null
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: number
          is_available?: boolean
          price?: string | null
          tenant_id?: string
          title?: string | null
        }
        Relationships: []
      }
      order_items: {
        Row: {
          detail: string
          extras: Json
          id: number
          kind: string
          name: string
          order_id: number
          price: number
          qty: number
        }
        Insert: {
          detail?: string
          extras?: Json
          id?: never
          kind: string
          name: string
          order_id: number
          price: number
          qty: number
        }
        Update: {
          detail?: string
          extras?: Json
          id?: never
          kind?: string
          name?: string
          order_id?: number
          price?: number
          qty?: number
        }
        Relationships: [
          {
            foreignKeyName: "order_items_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      orders: {
        Row: {
          address: string | null
          created_at: string
          customer_name: string | null
          id: number
          note: string | null
          phone: string | null
          status: string
          tenant_id: string
          total: number
        }
        Insert: {
          address?: string | null
          created_at?: string
          customer_name?: string | null
          id?: never
          note?: string | null
          phone?: string | null
          status?: string
          tenant_id: string
          total?: number
        }
        Update: {
          address?: string | null
          created_at?: string
          customer_name?: string | null
          id?: never
          note?: string | null
          phone?: string | null
          status?: string
          tenant_id?: string
          total?: number
        }
        Relationships: [
          {
            foreignKeyName: "orders_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      product_extras: {
        Row: {
          extra_id: number
          product_id: number
          tenant_id: string
        }
        Insert: {
          extra_id: number
          product_id: number
          tenant_id?: string
        }
        Update: {
          extra_id?: number
          product_id?: number
          tenant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "product_extras_extra_id_fkey"
            columns: ["extra_id"]
            isOneToOne: false
            referencedRelation: "extras"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "product_extras_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      products: {
        Row: {
          category_id: string | null
          created_at: string
          id: number
          image_url: string | null
          is_available: boolean | null
          is_featured: boolean
          name: string | null
          price: string | null
          tenant_id: string
        }
        Insert: {
          category_id?: string | null
          created_at?: string
          id?: number
          image_url?: string | null
          is_available?: boolean | null
          is_featured?: boolean
          name?: string | null
          price?: string | null
          tenant_id?: string
        }
        Update: {
          category_id?: string | null
          created_at?: string
          id?: number
          image_url?: string | null
          is_available?: boolean | null
          is_featured?: boolean
          name?: string | null
          price?: string | null
          tenant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "products_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "categories"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string | null
          description: string | null
          id: string
          name: string | null
          phone: string | null
          status: boolean
        }
        Insert: {
          avatar_url?: string | null
          created_at?: string | null
          description?: string | null
          id: string
          name?: string | null
          phone?: string | null
          status?: boolean
        }
        Update: {
          avatar_url?: string | null
          created_at?: string | null
          description?: string | null
          id?: string
          name?: string | null
          phone?: string | null
          status?: boolean
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      create_order:
        | {
            Args: {
              p_address: string
              p_customer: string
              p_items: Json
              p_note: string
              p_phone: string
              p_tenant_id: string
            }
            Returns: number
          }
        | {
            Args: {
              p_customer: string
              p_items: Json
              p_phone: string
              p_tenant_id: string
            }
            Returns: number
          }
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
