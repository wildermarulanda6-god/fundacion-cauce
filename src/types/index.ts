export type ProjectStatus = 'active' | 'paused' | 'completed';
export type StatusFilter = ProjectStatus | 'all';
export type DonorKind = 'person' | 'company';
export type AttentionState = 'enrolled' | 'in_progress' | 'graduated';

export interface Donor {
  id: string;
  name: string;
  kind: DonorKind;
  totalDonated: number;
  lastDonationAt: string;
}

export interface Project {
  id: string;
  title: string;
  summary: string;
  location: string;
  status: ProjectStatus;
  goalAmount: number;
  raisedAmount: number;
  imageUrl: string;
  donorIds: string[];
  beneficiaryIds: string[];
  reportIds: string[];
}

export interface Beneficiary {
  id: string;
  name: string;
  projectId: string;
  city: string;
  attention: AttentionState;
}

export interface Report {
  id: string;
  projectId: string;
  title: string;
  publishedAt: string;
}
export interface Donation {
  id: string;
  projectId: string;
  donorName: string;
  amount: number;
  createdAt: string;
}

export interface NewDonation {
  donorName: string;
  amount: number;
}

export interface ProjectInput {
  title: string;
  location: string;
  summary: string;
  goalAmount: number;
  status: ProjectStatus;
}

export interface AuthUser {
  id: string;
  name: string;
  email: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface AuthSession extends AuthTokens {
  user: AuthUser;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface RegisterInput {
  name: string;
  email: string;
  password: string;
}