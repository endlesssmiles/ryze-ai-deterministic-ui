import { ComponentNode, UIPlan } from "@/types/plan";
import { isAllowedComponent } from "./componentSchema";

export type ValidationResult = {
  valid: boolean;
  errors: string[];
};

const MAX_DEPTH = 10;

function validateComponentNode(
  node: ComponentNode,
  depth: number = 0
): string[] {
  const errors: string[] = [];

  // Check depth
  if (depth > MAX_DEPTH) {
    errors.push(`Component nesting too deep (max ${MAX_DEPTH})`);
    return errors;
  }

  // Check if component is allowed
  if (!isAllowedComponent(node.type)) {
    errors.push(`Component "${node.type}" is not in the allowed whitelist`);
  }

  // Check for script injection attempts
  if (node.props) {
    const propsStr = JSON.stringify(node.props).toLowerCase();
    if (
      propsStr.includes("<script") ||
      propsStr.includes("javascript:") ||
      propsStr.includes("onerror=") ||
      propsStr.includes("onclick=")
    ) {
      errors.push("Potential script injection detected in props");
    }
  }

  // Recursively validate children
  if (node.children) {
    node.children.forEach((child) => {
      errors.push(...validateComponentNode(child, depth + 1));
    });
  }

  return errors;
}

export function validatePlan(plan: UIPlan): ValidationResult {
  const errors: string[] = [];

  if (!plan.root) {
    errors.push("Plan must have a root component");
    return { valid: false, errors };
  }

  errors.push(...validateComponentNode(plan.root));

  return {
    valid: errors.length === 0,
    errors,
  };
}
