export interface User {
  id: number;
  username: string;
  password: string;
  roleId: number;
}

export interface Role {
  id: number;
  name: string;
}

export interface Permission {
  id: number;
  roleId: number;
  canEdit: boolean;
  canDelete: boolean;
}