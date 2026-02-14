export type ComponentNode = {
  type: string;
  props?: Record<string, any>;
  children?: ComponentNode[];
};

export type UIPlan = {
  root: ComponentNode;
  description: string;
};

export type Version = {
  id: string;
  timestamp: number;
  userRequest: string;
  plan: UIPlan;
  code: string;
  explanation: string;
};
