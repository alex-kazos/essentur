export interface Database {
  public: {
    Tables: {
      user_profiles: {
        Row: {
          id: string;
          username: string;
          full_name: string | null;
          avatar_url: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Tables['user_profiles']['Row'], 'created_at' | 'updated_at'>;
        Update: Partial<Tables['user_profiles']['Insert']>;
      };
      tasks: {
        Row: {
          id: string;
          title: string;
          description: string | null;
          status: 'todo' | 'in_progress' | 'done';
          priority: 'low' | 'medium' | 'high';
          assignee_id: string | null;
          due_date: string | null;
          created_by: string;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Tables['tasks']['Row'], 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Tables['tasks']['Insert']>;
      };
      messages: {
        Row: {
          id: string;
          content: string;
          sender_id: string;
          created_at: string;
          updated_at: string;
          read_by: string[];
        };
        Insert: Omit<Tables['messages']['Row'], 'id' | 'created_at' | 'updated_at' | 'read_by'>;
        Update: Partial<Tables['messages']['Insert']>;
      };
    };
  };
}

export type Tables = Database['public']['Tables'];