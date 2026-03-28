import zod from "zod";

const validation = (() => {
  // Create Task
  const create = new zod.object({
    title: zod.string(),
    description: zod.string().optional(),
    priority: zod.number().optional(),
  });

  // Update task
  const update = new zod.object({
    title: zod.string().min(1).optional(),
    description: zod.string().optional(),
    isComplete: zod.boolean().optional(),
    priority: zod.number().optional(),
  });

  return { create, update };
})();

export default validation;
// ◼ Title: String
// ◼ isComplete: Boolean
// ◼ createdAt: Date
// ◼ updateAt: date
// ◼ userId: String
// ◼ Description: String
