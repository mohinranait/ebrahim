export interface TSkill {
  _id: string;
  name: string;
  level: number;
  category: string;
  icon: string;
  image: string;
  color: string;
  status: boolean;
  order?: number;
}