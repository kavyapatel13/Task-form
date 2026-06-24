import React from 'react';
import { Formik, Form, Field, ErrorMessage} from 'formik';
import * as Yup from 'yup';

const RegistrationSchema = Yup.object().shape({
    username: Yup.string()
        .min(2, 'Too Short!')
        .required('Username is Required'),
    email: Yup.string()
        .email('Invalid email')
        .required('Email is Required'),
    password: Yup.string()
        .length(6, 'Password must be exactly 6 characters')
        .required('Password is Required'),
    password: Yup.string()
        .length(6, 'Password must be exactly 6 characters')
        .required('Password is Required'),
    number: Yup.string()
        .length(10, 'Contact Number must be in 10 digit')
        .required('Number is Required'),
    otp: Yup.string()
        .length(6, 'OTP must be exactly 6 characters')
        .required('OTP is Required')
});

function SimpleForm() {
  return (
    <Formik
      initialValues={{ username: '', email: '' ,password: '',number:'' ,otp: '' }}
      validationSchema={RegistrationSchema}
      onSubmit={(values, { resetForm }) => {
        console.log('Submitted:', values);
        resetForm();
      }}
    >
      <Form className="border border-black p-4 rounded max-w-md mx-auto flex flex-col gap-4">
        <div>
          <label className="block mb-1">Username</label>
          <Field
            name="username"
            type="text"
            placeholder="Enter Username"
            maxLength="10"
            className="w-full border border-black p-2 rounded"
          />
          <ErrorMessage
            name="username"
            component="div"
            className="text-red-500" />
        </div>

        <div>
          <label className="block mb-1">Email ID</label>
          <Field
            name="email"
            type="email"
            placeholder="Enter Email ID"
            className="w-full border border-black p-2 rounded"
          />
          <ErrorMessage
            name="email"
            component="div"
            className="text-red-500" />
        </div>
        
        <div>
            <label className="block mb-1">Password</label>
            <Field
              name="password"
              type="password"
              placeholder="Enter Password"
              className="w-full border border-black p-2 rounded"
            />
            <ErrorMessage
              name="password"
              component="div"
              className="text-red-500" />
        </div>

        <div>
            <label className="block mb-1">Confirm Password</label>
            <Field
              name="password"
              type="password"
              placeholder="Enter Confirm Password"
              className="w-full border border-black p-2 rounded"
            />
            <ErrorMessage
              name="password"
              component="div"
              className="text-red-500" />
        </div>

        <div>
          <label className="block mb-1">Contact Number</label>
            <Field
              name="number"
              type="text"
              placeholder="Enter Contact Number"
              className="w-full border border-black p-2 rounded"
              />
            <ErrorMessage
              name="number"
              component="div"
              className="text-red-500"
            />
        </div>

        <div>
          <label className="block mb-1">OTP</label>
            <Field
              name="otp"
              type="text"
              placeholder="Enter OTP"
              className="w-full border border-black p-2 rounded"
              />
            <ErrorMessage
              name="otp"
              component="div"
              className="text-red-500"
              />
        </div>

        <button
          type="submit"
          className="bg-black text-white p-2 rounded hover:bg-gray-500 cursor-pointer"
        >
          Submit
        </button>
      </Form>
    </Formik>
  );
}

export default function FormikYupValidation() {
  return (
    <div>
      <SimpleForm />
    </div>
  );
}