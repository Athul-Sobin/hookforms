import React from 'react';
import { SubmitHandler, useForm } from 'react-hook-form';
import './hookform.css';

enum Gender{
  male='male',
  female='female',
  other='other',
}

type FormFields ={
  firstName: string;
  email: string;
  password:string;
  confirmPassword: string;
  gender: Gender;
  age: number;
  terms: boolean;
};

const HookForm = () => {
  const { register, handleSubmit, reset, formState:{errors},watch } = useForm<FormFields>();

  const onSubmit: SubmitHandler <FormFields> = (data) => {
    console.log(data);
  };
  
  const password = watch('password');

  return (
    <div>
      <h2>React Hook Form</h2>

      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="form-group">
          <label>First Name</label>
          <input
            type="text"
            placeholder="Enter first name"
            {...register('firstName',{
                required: 'Please enter a valid Name',
                maxLength:{
                    value: 40,
                    message: "Name should not be more than 40 characters"
                },
                minLength: {
                    value: 2,
                    message: "Name should be more than 2 characters"
                },
                pattern: {
                     value: /^[A-Za-z]+$/,
                     message: 'Only letters are allowed'
                    }
                 })}
                  />
                  {errors.firstName && <p className="error">{errors.firstName?.message}</p>}
                  </div>

        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            placeholder="Enter email"
            {...register('email',{
              required: "Please enter a valid E-Mail",
              pattern: {
                value: /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z]{2,}$/i,
                message: "Email is not valid",
              }
            })}
          />
        </div>

        <div className="form-group">
          <label>Password</label>
          <input
            type="password"
            placeholder="Enter password"
            {...register('password',{
              required: "Password is required",
              minLength: {
                value: 6,
                message: "Password should be more than 6 characters"
              }
            })}
          />
          {errors.password && <p className="error">{errors.password?.message}</p>}
        </div>
        <div className="form-group">
          <label>Confirm Password</label>
          <input
            type="password"
            placeholder="Confirm password"
            {...register('confirmPassword', {
              required: 'Please confirm your password',
              validate: (value) =>
                value === password || 'Passwords do not match',
            })}
          />
          {errors.confirmPassword && (
            <p className="error">{errors.confirmPassword.message}</p>
          )}
        </div>

        <div className="form-group">
          <label>Gender</label>
          <select {...register('gender',{
            required: 'Please select a gender' 
          })}>
            <option value="">Select one</option>
            <option value="female">Female</option>
            <option value="male">Male</option>
            <option value="other">Other</option>
          </select>
          {errors.gender && <p className="error">{errors.gender?.message}</p>}
        </div>

        <div className="form-group">
          <label>Age</label>
            <input
             type="number"
             placeholder="Enter age"
             {...register('age',{
              required: 'Age is required',
             })}
            />
            {errors.age && <p className="error">{errors.age?.message}</p>}
        </div>


        <div className="form-group checkbox-group">
         <label>
            <input type="checkbox" {...register('terms',{
              required: "please agree to the terms and conditions"
            })} />
              <span className='text'>I agree to the terms and conditions</span>
         </label>
         {errors.terms && <p className="error">{errors.terms?.message}</p>}
        </div>

        <button type="submit">Submit</button>
        <button type="button" onClick={() => reset()}>Reset</button>
      </form>
    </div>
  );
};

export default HookForm;
