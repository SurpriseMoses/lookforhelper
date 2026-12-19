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
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      admin_settings: {
        Row: {
          helper_reminders_enabled: boolean
          id: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          helper_reminders_enabled?: boolean
          id?: number
          updated_at?: string
        }
        Update: {
          helper_reminders_enabled?: boolean
          id?: number
          updated_at?: string
        }
        Relationships: []
      }
      bookmarks: {
        Row: {
          created_at: string
          helper_user_id: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          helper_user_id: string
          id?: string
          user_id: string
        }
        Update: {
          created_at?: string
          helper_user_id?: string
          id?: string
          user_id?: string
        }
        Relationships: []
      }
      cities: {
        Row: {
          city_name: string
          country: string
          id: string
          latitude: number | null
          longitude: number | null
          province: string
        }
        ComputedFields: never
        Insert: {
          city_name: string
          country?: string
          id?: string
          latitude?: number | null
          longitude?: number | null
          province: string
        }
        Update: {
          city_name?: string
          country?: string
          id?: string
          latitude?: number | null
          longitude?: number | null
          province?: string
        }
        Relationships: []
      }
      conversations: {
        Row: {
          created_at: string
          helper_user_id: string
          id: string
          seeker_user_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          helper_user_id: string
          id?: string
          seeker_user_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          helper_user_id?: string
          id?: string
          seeker_user_id?: string
          updated_at?: string
        }
        Relationships: []
      }
      countries: {
        Row: {
          country_code: string
          country_name: string
          created_at: string
          currency: string
          default_language: string
          id: string
          is_active: boolean
          phone_prefix: string
        }
        ComputedFields: never
        Insert: {
          country_code: string
          country_name: string
          created_at?: string
          currency?: string
          default_language?: string
          id?: string
          is_active?: boolean
          phone_prefix?: string
        }
        Update: {
          country_code?: string
          country_name?: string
          created_at?: string
          currency?: string
          default_language?: string
          id?: string
          is_active?: boolean
          phone_prefix?: string
        }
        Relationships: []
      }
      disputes: {
        Row: {
          admin_notes: string | null
          created_at: string
          details: string | null
          hire_id: string | null
          id: string
          other_party_id: string
          reason: string
          reporter_id: string
          resolved_by: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          created_at?: string
          details?: string | null
          hire_id?: string | null
          id?: string
          other_party_id: string
          reason: string
          reporter_id: string
          resolved_by?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          admin_notes?: string | null
          created_at?: string
          details?: string | null
          hire_id?: string | null
          id?: string
          other_party_id?: string
          reason?: string
          reporter_id?: string
          resolved_by?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "disputes_hire_id_fkey"
            columns: ["hire_id"]
            isOneToOne: false
            referencedRelation: "hires"
            referencedColumns: ["id"]
          },
        ]
      }
      email_send_log: {
        Row: {
          created_at: string
          error_message: string | null
          id: string
          message_id: string | null
          metadata: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        Update: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email?: string
          status?: string
          template_name?: string
        }
        Relationships: []
      }
      email_send_state: {
        Row: {
          auth_email_ttl_minutes: number
          batch_size: number
          id: number
          retry_after_until: string | null
          send_delay_ms: number
          transactional_email_ttl_minutes: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Update: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Relationships: []
      }
      email_unsubscribe_tokens: {
        Row: {
          created_at: string
          email: string
          id: string
          token: string
          used_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          token: string
          used_at?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          token?: string
          used_at?: string | null
        }
        Relationships: []
      }
      featured_payments: {
        Row: {
          amount: number
          created_at: string
          currency: string | null
          id: string
          payment_country: string | null
          payment_provider: string | null
          payment_reference: string | null
          plan: string
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          currency?: string | null
          id?: string
          payment_country?: string | null
          payment_provider?: string | null
          payment_reference?: string | null
          plan: string
          status?: string
          user_id: string
        }
        Update: {
          amount?: number
          created_at?: string
          currency?: string | null
          id?: string
          payment_country?: string | null
          payment_provider?: string | null
          payment_reference?: string | null
          plan?: string
          status?: string
          user_id?: string
        }
        Relationships: []
      }
      helper_details: {
        Row: {
          about_me: string | null
          age: number | null
          availability_status: string
          available_from: string | null
          average_rating: number | null
          background_check_available: boolean
          background_check_requested: boolean
          background_check_status: string
          city: string | null
          country: string | null
          created_at: string
          featured_status: string
          featured_type: string | null
          featured_until: string | null
          gender: string | null
          helper_references: Json | null
          id: string
          is_featured: boolean
          is_published: boolean | null
          languages: string[] | null
          latitude: number | null
          longitude: number | null
          preferred_hours: string | null
          province: string | null
          salary_expectation: string | null
          salary_max: number | null
          salary_min: number | null
          salary_negotiable: boolean | null
          skill_experience: Json | null
          skills: string[] | null
          total_reviews: number | null
          updated_at: string
          user_id: string
          video_introduction_url: string | null
          video_views: number
          willing_to_work_abroad: boolean | null
          work_authorization_status: string | null
          work_type: string[] | null
          years_experience: number | null
        }
        ComputedFields: never
        Insert: {
          about_me?: string | null
          age?: number | null
          availability_status?: string
          available_from?: string | null
          average_rating?: number | null
          background_check_available?: boolean
          background_check_requested?: boolean
          background_check_status?: string
          city?: string | null
          country?: string | null
          created_at?: string
          featured_status?: string
          featured_type?: string | null
          featured_until?: string | null
          gender?: string | null
          helper_references?: Json | null
          id?: string
          is_featured?: boolean
          is_published?: boolean | null
          languages?: string[] | null
          latitude?: number | null
          longitude?: number | null
          preferred_hours?: string | null
          province?: string | null
          salary_expectation?: string | null
          salary_max?: number | null
          salary_min?: number | null
          salary_negotiable?: boolean | null
          skill_experience?: Json | null
          skills?: string[] | null
          total_reviews?: number | null
          updated_at?: string
          user_id: string
          video_introduction_url?: string | null
          video_views?: number
          willing_to_work_abroad?: boolean | null
          work_authorization_status?: string | null
          work_type?: string[] | null
          years_experience?: number | null
        }
        Update: {
          about_me?: string | null
          age?: number | null
          availability_status?: string
          available_from?: string | null
          average_rating?: number | null
          background_check_available?: boolean
          background_check_requested?: boolean
          background_check_status?: string
          city?: string | null
          country?: string | null
          created_at?: string
          featured_status?: string
          featured_type?: string | null
          featured_until?: string | null
          gender?: string | null
          helper_references?: Json | null
          id?: string
          is_featured?: boolean
          is_published?: boolean | null
          languages?: string[] | null
          latitude?: number | null
          longitude?: number | null
          preferred_hours?: string | null
          province?: string | null
          salary_expectation?: string | null
          salary_max?: number | null
          salary_min?: number | null
          salary_negotiable?: boolean | null
          skill_experience?: Json | null
          skills?: string[] | null
          total_reviews?: number | null
          updated_at?: string
          user_id?: string
          video_introduction_url?: string | null
          video_views?: number
          willing_to_work_abroad?: boolean | null
          work_authorization_status?: string | null
          work_type?: string[] | null
          years_experience?: number | null
        }
        Relationships: []
      }
      helper_photos: {
        Row: {
          caption: string | null
          created_at: string
          display_order: number
          id: string
          photo_url: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          caption?: string | null
          created_at?: string
          display_order?: number
          id?: string
          photo_url: string
          user_id: string
        }
        Update: {
          caption?: string | null
          created_at?: string
          display_order?: number
          id?: string
          photo_url?: string
          user_id?: string
        }
        Relationships: []
      }
      helper_reminder_tracking: {
        Row: {
          completed_at: string | null
          created_at: string
          email_step: number
          last_reminder_sent_at: string | null
          unsubscribed: boolean
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          created_at?: string
          email_step?: number
          last_reminder_sent_at?: string | null
          unsubscribed?: boolean
          updated_at?: string
          user_id: string
        }
        Update: {
          completed_at?: string | null
          created_at?: string
          email_step?: number
          last_reminder_sent_at?: string | null
          unsubscribed?: boolean
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      helper_reviews: {
        Row: {
          comment: string | null
          created_at: string
          helper_id: string
          id: string
          rating: number
          seeker_id: string
        }
        ComputedFields: never
        Insert: {
          comment?: string | null
          created_at?: string
          helper_id: string
          id?: string
          rating: number
          seeker_id: string
        }
        Update: {
          comment?: string | null
          created_at?: string
          helper_id?: string
          id?: string
          rating?: number
          seeker_id?: string
        }
        Relationships: []
      }
      helper_subscriptions: {
        Row: {
          created_at: string
          current_period_end: string | null
          current_period_start: string | null
          featured_active: boolean
          featured_cancelled: boolean
          featured_cancelled_at: string | null
          featured_expires_at: string | null
          id: string
          status: string
          trial_end: string
          trial_start: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          current_period_end?: string | null
          current_period_start?: string | null
          featured_active?: boolean
          featured_cancelled?: boolean
          featured_cancelled_at?: string | null
          featured_expires_at?: string | null
          id?: string
          status?: string
          trial_end?: string
          trial_start?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          current_period_end?: string | null
          current_period_start?: string | null
          featured_active?: boolean
          featured_cancelled?: boolean
          featured_cancelled_at?: string | null
          featured_expires_at?: string | null
          id?: string
          status?: string
          trial_end?: string
          trial_start?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      hires: {
        Row: {
          confirmed_at: string | null
          confirmed_by_helper: boolean
          confirmed_by_seeker: boolean
          conversation_id: string | null
          created_at: string
          ended_at: string | null
          helper_id: string
          id: string
          seeker_id: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          confirmed_at?: string | null
          confirmed_by_helper?: boolean
          confirmed_by_seeker?: boolean
          conversation_id?: string | null
          created_at?: string
          ended_at?: string | null
          helper_id: string
          id?: string
          seeker_id: string
          status?: string
          updated_at?: string
        }
        Update: {
          confirmed_at?: string | null
          confirmed_by_helper?: boolean
          confirmed_by_seeker?: boolean
          conversation_id?: string | null
          created_at?: string
          ended_at?: string | null
          helper_id?: string
          id?: string
          seeker_id?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "hires_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      institution_announcements: {
        Row: {
          caption: string | null
          created_at: string
          expires_at: string
          id: string
          image_url: string | null
          institution_id: string
          is_paid: boolean
          payment_reference: string | null
          title: string
        }
        ComputedFields: never
        Insert: {
          caption?: string | null
          created_at?: string
          expires_at?: string
          id?: string
          image_url?: string | null
          institution_id: string
          is_paid?: boolean
          payment_reference?: string | null
          title: string
        }
        Update: {
          caption?: string | null
          created_at?: string
          expires_at?: string
          id?: string
          image_url?: string | null
          institution_id?: string
          is_paid?: boolean
          payment_reference?: string | null
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "institution_announcements_institution_id_fkey"
            columns: ["institution_id"]
            isOneToOne: false
            referencedRelation: "institutions"
            referencedColumns: ["id"]
          },
        ]
      }
      institution_courses: {
        Row: {
          category: string
          certificate_included: boolean
          course_name: string
          created_at: string
          currency: string
          description: string | null
          duration: string | null
          fee: number | null
          id: string
          installments_available: boolean
          institution_id: string
          requirements: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category?: string
          certificate_included?: boolean
          course_name: string
          created_at?: string
          currency?: string
          description?: string | null
          duration?: string | null
          fee?: number | null
          id?: string
          installments_available?: boolean
          institution_id: string
          requirements?: string | null
          updated_at?: string
        }
        Update: {
          category?: string
          certificate_included?: boolean
          course_name?: string
          created_at?: string
          currency?: string
          description?: string | null
          duration?: string | null
          fee?: number | null
          id?: string
          installments_available?: boolean
          institution_id?: string
          requirements?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "institution_courses_institution_id_fkey"
            columns: ["institution_id"]
            isOneToOne: false
            referencedRelation: "institutions"
            referencedColumns: ["id"]
          },
        ]
      }
      institution_gallery: {
        Row: {
          caption: string | null
          created_at: string
          display_order: number
          id: string
          image_url: string
          institution_id: string
        }
        ComputedFields: never
        Insert: {
          caption?: string | null
          created_at?: string
          display_order?: number
          id?: string
          image_url: string
          institution_id: string
        }
        Update: {
          caption?: string | null
          created_at?: string
          display_order?: number
          id?: string
          image_url?: string
          institution_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "institution_gallery_institution_id_fkey"
            columns: ["institution_id"]
            isOneToOne: false
            referencedRelation: "institutions"
            referencedColumns: ["id"]
          },
        ]
      }
      institution_payments: {
        Row: {
          amount: number
          created_at: string
          currency: string
          id: string
          institution_id: string
          payment_country: string | null
          payment_provider: string
          payment_reference: string | null
          payment_status: string
          payment_type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          currency?: string
          id?: string
          institution_id: string
          payment_country?: string | null
          payment_provider?: string
          payment_reference?: string | null
          payment_status?: string
          payment_type: string
          user_id: string
        }
        Update: {
          amount?: number
          created_at?: string
          currency?: string
          id?: string
          institution_id?: string
          payment_country?: string | null
          payment_provider?: string
          payment_reference?: string | null
          payment_status?: string
          payment_type?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "institution_payments_institution_id_fkey"
            columns: ["institution_id"]
            isOneToOne: false
            referencedRelation: "institutions"
            referencedColumns: ["id"]
          },
        ]
      }
      institutions: {
        Row: {
          banner_url: string | null
          city: string | null
          country: string
          created_at: string
          description: string | null
          email: string | null
          facebook_url: string | null
          id: string
          instagram_url: string | null
          institution_name: string
          is_suspended: boolean
          logo_url: string | null
          phone: string | null
          registration_document_url: string | null
          registration_number: string | null
          rejection_reason: string | null
          tiktok_url: string | null
          updated_at: string
          user_id: string
          verification_paid: boolean
          verification_status: string
          verified_at: string | null
          website: string | null
        }
        ComputedFields: never
        Insert: {
          banner_url?: string | null
          city?: string | null
          country?: string
          created_at?: string
          description?: string | null
          email?: string | null
          facebook_url?: string | null
          id?: string
          instagram_url?: string | null
          institution_name?: string
          is_suspended?: boolean
          logo_url?: string | null
          phone?: string | null
          registration_document_url?: string | null
          registration_number?: string | null
          rejection_reason?: string | null
          tiktok_url?: string | null
          updated_at?: string
          user_id: string
          verification_paid?: boolean
          verification_status?: string
          verified_at?: string | null
          website?: string | null
        }
        Update: {
          banner_url?: string | null
          city?: string | null
          country?: string
          created_at?: string
          description?: string | null
          email?: string | null
          facebook_url?: string | null
          id?: string
          instagram_url?: string | null
          institution_name?: string
          is_suspended?: boolean
          logo_url?: string | null
          phone?: string | null
          registration_document_url?: string | null
          registration_number?: string | null
          rejection_reason?: string | null
          tiktok_url?: string | null
          updated_at?: string
          user_id?: string
          verification_paid?: boolean
          verification_status?: string
          verified_at?: string | null
          website?: string | null
        }
        Relationships: []
      }
      interviews: {
        Row: {
          conversation_id: string | null
          created_at: string
          helper_response: string | null
          helper_user_id: string
          id: string
          interview_type: string
          location: string | null
          meeting_link: string | null
          meeting_method: string | null
          notes: string | null
          proposed_date: string
          seeker_message: string | null
          seeker_user_id: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          conversation_id?: string | null
          created_at?: string
          helper_response?: string | null
          helper_user_id: string
          id?: string
          interview_type?: string
          location?: string | null
          meeting_link?: string | null
          meeting_method?: string | null
          notes?: string | null
          proposed_date: string
          seeker_message?: string | null
          seeker_user_id: string
          status?: string
          updated_at?: string
        }
        Update: {
          conversation_id?: string | null
          created_at?: string
          helper_response?: string | null
          helper_user_id?: string
          id?: string
          interview_type?: string
          location?: string | null
          meeting_link?: string | null
          meeting_method?: string | null
          notes?: string | null
          proposed_date?: string
          seeker_message?: string | null
          seeker_user_id?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "interviews_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      job_hires: {
        Row: {
          confirmed_at: string | null
          created_at: string
          helper_confirmed: boolean
          helper_user_id: string
          id: string
          interview_id: string
          seeker_confirmed: boolean
          seeker_user_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          confirmed_at?: string | null
          created_at?: string
          helper_confirmed?: boolean
          helper_user_id: string
          id?: string
          interview_id: string
          seeker_confirmed?: boolean
          seeker_user_id: string
          updated_at?: string
        }
        Update: {
          confirmed_at?: string | null
          created_at?: string
          helper_confirmed?: boolean
          helper_user_id?: string
          id?: string
          interview_id?: string
          seeker_confirmed?: boolean
          seeker_user_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "job_hires_interview_id_fkey"
            columns: ["interview_id"]
            isOneToOne: true
            referencedRelation: "interviews"
            referencedColumns: ["id"]
          },
        ]
      }
      job_responses: {
        Row: {
          created_at: string
          helper_id: string
          id: string
          job_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          helper_id: string
          id?: string
          job_id: string
        }
        Update: {
          created_at?: string
          helper_id?: string
          id?: string
          job_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "job_responses_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "jobs"
            referencedColumns: ["id"]
          },
        ]
      }
      jobs: {
        Row: {
          city: string | null
          country: string | null
          created_at: string
          description: string | null
          id: string
          latitude: number | null
          location_preference: string
          longitude: number | null
          province: string | null
          seeker_id: string
          skills: string[]
          status: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          city?: string | null
          country?: string | null
          created_at?: string
          description?: string | null
          id?: string
          latitude?: number | null
          location_preference?: string
          longitude?: number | null
          province?: string | null
          seeker_id: string
          skills?: string[]
          status?: string
          title?: string
          updated_at?: string
        }
        Update: {
          city?: string | null
          country?: string | null
          created_at?: string
          description?: string | null
          id?: string
          latitude?: number | null
          location_preference?: string
          longitude?: number | null
          province?: string | null
          seeker_id?: string
          skills?: string[]
          status?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      messages: {
        Row: {
          content: string
          conversation_id: string
          created_at: string
          id: string
          read: boolean
          sender_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          conversation_id: string
          created_at?: string
          id?: string
          read?: boolean
          sender_id: string
        }
        Update: {
          content?: string
          conversation_id?: string
          created_at?: string
          id?: string
          read?: boolean
          sender_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "messages_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      notifications: {
        Row: {
          body: string | null
          created_at: string
          id: string
          link: string | null
          read: boolean
          title: string
          type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          body?: string | null
          created_at?: string
          id?: string
          link?: string | null
          read?: boolean
          title: string
          type: string
          user_id: string
        }
        Update: {
          body?: string | null
          created_at?: string
          id?: string
          link?: string | null
          read?: boolean
          title?: string
          type?: string
          user_id?: string
        }
        Relationships: []
      }
      profile_analytics: {
        Row: {
          id: string
          messages_received_last_7_days: number
          profile_views_last_7_days: number
          search_appearances_last_7_days: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          messages_received_last_7_days?: number
          profile_views_last_7_days?: number
          search_appearances_last_7_days?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          id?: string
          messages_received_last_7_days?: number
          profile_views_last_7_days?: number
          search_appearances_last_7_days?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          full_name: string
          id: string
          is_suspended: boolean
          is_verified: boolean
          last_active_at: string | null
          phone_number: string | null
          referral_code: string | null
          referred_by: string | null
          suspended_at: string | null
          suspended_reason: string | null
          updated_at: string
          user_id: string
          verified_at: string | null
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string
          full_name?: string
          id?: string
          is_suspended?: boolean
          is_verified?: boolean
          last_active_at?: string | null
          phone_number?: string | null
          referral_code?: string | null
          referred_by?: string | null
          suspended_at?: string | null
          suspended_reason?: string | null
          updated_at?: string
          user_id: string
          verified_at?: string | null
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          full_name?: string
          id?: string
          is_suspended?: boolean
          is_verified?: boolean
          last_active_at?: string | null
          phone_number?: string | null
          referral_code?: string | null
          referred_by?: string | null
          suspended_at?: string | null
          suspended_reason?: string | null
          updated_at?: string
          user_id?: string
          verified_at?: string | null
        }
        Relationships: []
      }
      referrals: {
        Row: {
          created_at: string
          id: string
          referral_code: string | null
          referred_user_id: string
          referrer_id: string
          reward_given: boolean
          status: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          referral_code?: string | null
          referred_user_id: string
          referrer_id: string
          reward_given?: boolean
          status?: string
        }
        Update: {
          created_at?: string
          id?: string
          referral_code?: string | null
          referred_user_id?: string
          referrer_id?: string
          reward_given?: boolean
          status?: string
        }
        Relationships: []
      }
      reports: {
        Row: {
          admin_notes: string | null
          context_id: string | null
          context_type: string
          created_at: string
          details: string | null
          id: string
          reason: string
          reported_user_id: string
          reporter_user_id: string
          resolved_by: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          context_id?: string | null
          context_type?: string
          created_at?: string
          details?: string | null
          id?: string
          reason: string
          reported_user_id: string
          reporter_user_id: string
          resolved_by?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          admin_notes?: string | null
          context_id?: string | null
          context_type?: string
          created_at?: string
          details?: string | null
          id?: string
          reason?: string
          reported_user_id?: string
          reporter_user_id?: string
          resolved_by?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      response_metrics: {
        Row: {
          avg_response_minutes: number
          id: string
          response_count: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          avg_response_minutes?: number
          id?: string
          response_count?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          avg_response_minutes?: number
          id?: string
          response_count?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      reviews: {
        Row: {
          comment: string | null
          created_at: string
          id: string
          interview_id: string
          rating: number
          reviewee_user_id: string
          reviewer_user_id: string
        }
        ComputedFields: never
        Insert: {
          comment?: string | null
          created_at?: string
          id?: string
          interview_id: string
          rating: number
          reviewee_user_id: string
          reviewer_user_id: string
        }
        Update: {
          comment?: string | null
          created_at?: string
          id?: string
          interview_id?: string
          rating?: number
          reviewee_user_id?: string
          reviewer_user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "reviews_interview_id_fkey"
            columns: ["interview_id"]
            isOneToOne: false
            referencedRelation: "interviews"
            referencedColumns: ["id"]
          },
        ]
      }
      saved_institutions: {
        Row: {
          created_at: string
          helper_id: string
          id: string
          institution_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          helper_id: string
          id?: string
          institution_id: string
        }
        Update: {
          created_at?: string
          helper_id?: string
          id?: string
          institution_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "saved_institutions_institution_id_fkey"
            columns: ["institution_id"]
            isOneToOne: false
            referencedRelation: "institutions"
            referencedColumns: ["id"]
          },
        ]
      }
      saved_searches: {
        Row: {
          created_at: string
          filters: NonNullable<Json>
          id: string
          last_notified_at: string | null
          name: string
          notify_new_matches: boolean
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          filters?: NonNullable<Json>
          id?: string
          last_notified_at?: string | null
          name?: string
          notify_new_matches?: boolean
          user_id: string
        }
        Update: {
          created_at?: string
          filters?: NonNullable<Json>
          id?: string
          last_notified_at?: string | null
          name?: string
          notify_new_matches?: boolean
          user_id?: string
        }
        Relationships: []
      }
      seeker_subscriptions: {
        Row: {
          amount: number | null
          created_at: string
          currency: string | null
          current_period_end: string | null
          current_period_start: string | null
          id: string
          payment_country: string | null
          payment_provider: string | null
          payment_reference: string | null
          status: string
          stripe_customer_id: string | null
          stripe_subscription_id: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount?: number | null
          created_at?: string
          currency?: string | null
          current_period_end?: string | null
          current_period_start?: string | null
          id?: string
          payment_country?: string | null
          payment_provider?: string | null
          payment_reference?: string | null
          status?: string
          stripe_customer_id?: string | null
          stripe_subscription_id?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          amount?: number | null
          created_at?: string
          currency?: string | null
          current_period_end?: string | null
          current_period_start?: string | null
          id?: string
          payment_country?: string | null
          payment_provider?: string | null
          payment_reference?: string | null
          status?: string
          stripe_customer_id?: string | null
          stripe_subscription_id?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      suppressed_emails: {
        Row: {
          created_at: string
          email: string
          id: string
          metadata: Json | null
          reason: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          metadata?: Json | null
          reason: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          metadata?: Json | null
          reason?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      verification_payments: {
        Row: {
          amount: number
          created_at: string
          currency: string | null
          id: string
          payment_country: string | null
          payment_provider: string | null
          payment_reference: string | null
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount?: number
          created_at?: string
          currency?: string | null
          id?: string
          payment_country?: string | null
          payment_provider?: string | null
          payment_reference?: string | null
          status?: string
          user_id: string
        }
        Update: {
          amount?: number
          created_at?: string
          currency?: string | null
          id?: string
          payment_country?: string | null
          payment_provider?: string | null
          payment_reference?: string | null
          status?: string
          user_id?: string
        }
        Relationships: []
      }
      verification_requests: {
        Row: {
          country_of_origin: string | null
          created_at: string
          document_number: string | null
          document_type: string | null
          document_url: string
          expiry_date: string | null
          id: string
          payment_id: string | null
          rejection_reason: string | null
          reviewed_by: string | null
          selfie_url: string | null
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          country_of_origin?: string | null
          created_at?: string
          document_number?: string | null
          document_type?: string | null
          document_url: string
          expiry_date?: string | null
          id?: string
          payment_id?: string | null
          rejection_reason?: string | null
          reviewed_by?: string | null
          selfie_url?: string | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          country_of_origin?: string | null
          created_at?: string
          document_number?: string | null
          document_type?: string | null
          document_url?: string
          expiry_date?: string | null
          id?: string
          payment_id?: string | null
          rejection_reason?: string | null
          reviewed_by?: string | null
          selfie_url?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "verification_requests_payment_id_fkey"
            columns: ["payment_id"]
            isOneToOne: false
            referencedRelation: "verification_payments"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      admin_list_institutions: {
        Args: Record<PropertyKey, never>
        Returns: {
          banner_url: string | null
          city: string | null
          country: string
          created_at: string
          description: string | null
          email: string | null
          facebook_url: string | null
          id: string
          instagram_url: string | null
          institution_name: string
          is_suspended: boolean
          logo_url: string | null
          phone: string | null
          registration_document_url: string | null
          registration_number: string | null
          rejection_reason: string | null
          tiktok_url: string | null
          updated_at: string
          user_id: string
          verification_paid: boolean
          verification_status: string
          verified_at: string | null
          website: string | null
        }[]
        SetofOptions: {
          from: "*"
          to: "institutions"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      delete_email: {
        Args: { message_id: number; queue_name: string }
        Returns: boolean
      }
      email_queue_dispatch: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      enqueue_email: {
        Args: { payload: Json; queue_name: string }
        Returns: number
      }
      get_helper_references_full: { Args: { _user_id: string }; Returns: Json }
      get_helper_references_public: {
        Args: { _user_id: string }
        Returns: Json
      }
      get_my_institution_private: {
        Args: Record<PropertyKey, never>
        Returns: {
          id: string
          registration_document_url: string
          registration_number: string
          rejection_reason: string
        }[]
      }
      get_my_phone: { Args: Record<PropertyKey, never>; Returns: string }
      has_active_seeker_subscription: {
        Args: { _user_id: string }
        Returns: boolean
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      haversine_distance: {
        Args: { lat1: number; lat2: number; lon1: number; lon2: number }
        Returns: number
      }
      is_verified_institution: { Args: { _user_id: string }; Returns: boolean }
      move_to_dlq: {
        Args: {
          dlq_name: string
          message_id: number
          payload: Json
          source_queue: string
        }
        Returns: number
      }
      read_email_batch: {
        Args: { batch_size: number; queue_name: string; vt: number }
        Returns: {
          message: Json
          msg_id: number
          read_ct: number
        }[]
      }
      search_cities: {
        Args: { result_limit?: number; search_term: string }
        Returns: {
          city_name: string
          country: string
          id: string
          latitude: number
          longitude: number
          province: string
          similarity_score: number
        }[]
      }
      track_profile_view: {
        Args: { helper_user_id: string }
        Returns: undefined
      }
      track_search_appearances: {
        Args: { helper_user_ids: string[] }
        Returns: undefined
      }
      track_video_view: { Args: { helper_user_id: string }; Returns: undefined }
      update_last_active: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
    }
    Enums: {
      app_role: "seeker" | "helper" | "admin" | "institution"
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
    Enums: {
      app_role: ["seeker", "helper", "admin", "institution"],
    },
  },
} as const
