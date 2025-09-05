import { supabase } from "@/lib/supabase"
import type { EnrichedProfile } from "@/types/enrichedprofile"

export const resumeDataProvider = {
  async get(req: { documentId: string }) {
    const { data, error } = await supabase
      .from("resumes")
      .select("data")
      .eq("user_id", req.documentId)
      .single()

    if (error) {
      return { data: null, success: false, statusCode: 500, message: error.message }
    }

    return { data: data.data, success: true, statusCode: 200 }
  },

  async save(req: { documentId: string; data: EnrichedProfile }) {
    const { data, error } = await supabase
      .from("resumes")
      .update({ data: req.data, updated_at: new Date().toISOString() })
      .eq("user_id", req.documentId)
      .select("user_id")
      .single()

    if (error) {
      return { data: null, success: false, statusCode: 500, message: error.message }
    }

    return { data: { user_id: data.user_id }, success: true, statusCode: 200 }
  },

  async delete(req: { documentId: string }) {
    const { error } = await supabase.from("resumes").delete().eq("user_id", req.documentId)

    if (error) {
      return { data: null, success: false, statusCode: 500, message: error.message }
    }

    return { success: true, statusCode: 200 }
  },
}
