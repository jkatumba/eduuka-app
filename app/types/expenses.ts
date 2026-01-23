export interface Sale {
  id: string; 
  item: string;
  quantity: number;
  amount: number;
  description: string;
  category: string;
  verified: boolean;
  created_by: string;
  created_at: string | Date;
}


export type AlertState = {
  isOpen: boolean;
  title: string;
  message: string;
  type: "info" | "success" | "warning" | "danger";
  onConfirm?: () => void;
};
