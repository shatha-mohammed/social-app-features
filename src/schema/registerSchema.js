import * as zod from 'zod';

export const Scheme = zod
  .object({
    name: zod.string()
      .nonempty('Name is required')
      .min(3, 'Name must be at least 3 characters long')
      .max(20, 'Name must be at most 20 characters long'),

    email: zod.string()
      .nonempty('Email is required')
      .email('Email is invalid'), 

    password: zod.string()
      .nonempty('Password is required')
      .regex(
        /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/,
        "Password must include uppercase, lowercase, number, and special character"
      ),

    rePassword: zod.string()
      .nonempty('Confirm password is required'),

    dateOfBirth: zod.coerce.date().refine((date) => {
      const today = new Date();
      const age = today.getFullYear() - date.getFullYear();
      const monthDiff = today.getMonth() - date.getMonth();
      const dayDiff = today.getDate() - date.getDate();
      if (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0)) {
        return age - 1 >= 18;
      }
      return age >= 18;
    }, {
      message: 'You must be at least 18 years old'
    }),

    gender: zod.string()
      .nonempty("Gender is required")
      .toLowerCase()
      .refine(val => val === 'male' || val === 'female', {
        message: 'Gender must be male or female'
      })
  })
  .refine((data) => data.password === data.rePassword, {
    path: ['rePassword'],
    message: 'Passwords do not match',
  });

