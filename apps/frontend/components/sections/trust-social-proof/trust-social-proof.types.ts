
export interface Recommendation {
  id: string;
  name: string;
  position: string;
  organization: string;
  message: string;
  relationship: string;
  created_at: string;
}

export interface SpeakingHighlight {
  eventName: string;
  topic: string;
  location: string;
  year: string;
}
