export interface Submission {
  id: number;
  nom: string;
  telephone: string;
  description: string | null;
  contacted: boolean;
  createdAt: string;
  updatedAt: string;
  email: string | null;
}
