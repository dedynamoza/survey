export enum AppStep {
  VISIT_INFO = 1,
  INTERNAL_EXP = 2,
  CUSTOMER_SURVEY = 3,
  REVIEW_SUBMIT = 4,
  SUCCESS = 5
}

export interface Visitor {
  id: string;
  name: string;
  role: string;
}

export interface Branch {
  id: string;
  name: string;
  region: string;
}

export interface FormData {
  // Step 1
  date: string;
  visitorId: string;
  branchId: string;
  hasInternalCheck: boolean;

  // Step 2 (Optional)
  internalStatus: 'NO_NEED_IMPROVEMENT' | 'NEED_IMPROVEMENT' | null;
  internalNotes: string;

  // Step 3
  rating: number; // 1-5
  customerFeedback: string;
  imageBase64: string | null; // For upload
  imageMimeType: string | null;

  // AI Generated
  aiSummary?: string;
  sentiment?: string;
}
