import zod from "zod";

const validation = (() => {
  // Change pass
  const changePass = zod
    .object({
      oldPassword: zod.string(),
      password: zod.string().min(8, "Password must be at least 8 characters"),
      confirmPassword: zod.string(),
    })
    .refine((schema) => schema.password === schema.confirmPassword, {
      error: "Passwords doesn't match!",
      path: ["Passwords"],
    });

  // Create user
  const create = zod
    .object({
      email: zod.email(),
      username: zod.string().min(3, "Type proper username"),
      password: zod.string().min(8, "Password must be at least 8 characters"),
      confirmPassword: zod.string(),
    })
    .refine((schema) => schema.password === schema.confirmPassword, {
      error: "Password doesn't match!",
      path: ["Passwords"],
    });

  //Login
  const login = zod.object({
    email: zod.email(),
    password: zod.string(),
  });

  // Reset password
  const resetPass = zod
    .object({
      password: zod.string().min(8, "Password must be at least 8 characters"),
      confirmPassword: zod.string(),
      id: zod.string(),
    })
    .refine((schema) => schema.password === schema.confirmPassword, {
      error: "Password doesn't match!",
      path: ["Passwords"],
    });

  // Update User
  const update = zod.object({
    username: zod.string().optional(),
  });

  const forgetPassword = zod.object({
    email: zod.string().optional(),
  });

  return { update, create, resetPass, changePass, login, forgetPassword };
})();

export default validation;
