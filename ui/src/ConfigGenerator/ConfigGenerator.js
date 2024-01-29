// ConfigGenerator.js

import React from 'react';
import { Box, Button, FormControl, FormHelperText, InputLabel, MenuItem, Select, Stack, TextField, Typography } from '@mui/material';
import * as Yup from 'yup';
import { useFormik } from 'formik';

const validationSchema = Yup.object({
  firstName: Yup.string().required('First Name is required'),
  lastName: Yup.string().required('Last Name is required'),
  email: Yup.string().email('Invalid email').required('Email is required'),
  phone: Yup.string().required('Phone number is required'),
  address: Yup.string().required('Address is required'),
  city: Yup.string().required('City is required'),
  state: Yup.string().required('State is required'),
  zipCode: Yup.string().required('Zip Code is required'),
  dateOfBirth: Yup.date().required('Date of Birth is required'),
  gender: Yup.string().required('Gender is required'),
});

const ConfigGenerator = () => {
  const formik = useFormik({
    initialValues: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      address: '',
      city: '',
      state: '',
      zipCode: '',
      dateOfBirth: '',
      gender: '',
    },
    validationSchema,
    onSubmit: (values) => {
      // Handle form submission
      console.log('Form submitted:', values);
    },
  });

  return (
    <Stack style={{ height: 'calc(100vh - 150px)' }} spacing={6} px={12} py={6}>
      <Typography variant="h5" fontWeight="bold" color="secondary">
        General Information
      </Typography>
      
      <form onSubmit={formik.handleSubmit}>

        <Stack direction="row" spacing={6} style={{ height: '100%' }}>
          <Stack spacing={4} width="33%">
            <TextField
              id="firstName"
              label="First Name"
              variant="standard"
              onChange={formik.handleChange}
              value={formik.values.firstName}
              error={Boolean(formik.errors.firstName)}
              helperText={formik.errors.firstName}
              fullWidth
            />

            <TextField
              id="email"
              label="Email"
              variant="standard"
              onChange={formik.handleChange}
              value={formik.values.email}
              error={Boolean(formik.errors.email)}
              helperText={formik.errors.email}
              fullWidth
            />

            <TextField
              id="email"
              label="Email"
              variant="standard"
              onChange={formik.handleChange}
              value={formik.values.email}
              error={Boolean(formik.errors.email)}
              helperText={formik.errors.email}
              fullWidth
            />

            <TextField
              id="email"
              label="Email"
              variant="standard"
              onChange={formik.handleChange}
              value={formik.values.email}
              error={Boolean(formik.errors.email)}
              helperText={formik.errors.email}
              fullWidth
            />

            {/* Add more fields for personal information */}
          </Stack>

          <Stack spacing={4} width="33%">
            <TextField
              id="firstName"
              label="First Name"
              variant="standard"
              onChange={formik.handleChange}
              value={formik.values.firstName}
              error={Boolean(formik.errors.firstName)}
              helperText={formik.errors.firstName}
              fullWidth
            />

            <TextField
              id="email"
              label="Email"
              variant="standard"
              onChange={formik.handleChange}
              value={formik.values.email}
              error={Boolean(formik.errors.email)}
              helperText={formik.errors.email}
              fullWidth
            />

            <TextField
              id="email"
              label="Email"
              variant="standard"
              onChange={formik.handleChange}
              value={formik.values.email}
              error={Boolean(formik.errors.email)}
              helperText={formik.errors.email}
              fullWidth
            />

            <TextField
              id="email"
              label="Email"
              variant="standard"
              onChange={formik.handleChange}
              value={formik.values.email}
              error={Boolean(formik.errors.email)}
              helperText={formik.errors.email}
              fullWidth
            />

            {/* Add more fields for personal information */}
          </Stack>

          <Stack spacing={4} width="33%">
            <TextField
              id="lastName"
              label="Last Name"
              variant="standard"
              onChange={formik.handleChange}
              value={formik.values.lastName}
              error={Boolean(formik.errors.lastName)}
              helperText={formik.errors.lastName}
              fullWidth
            />

            <TextField
              id="phone"
              label="Phone"
              variant="standard"
              onChange={formik.handleChange}
              value={formik.values.phone}
              error={Boolean(formik.errors.phone)}
              helperText={formik.errors.phone}
              fullWidth
            />

            {/* Add more fields for personal information */}
          </Stack>
        </Stack>

        <Button type="submit" variant="contained" size="large" color="secondary" sx={{ borderRadius: 25 }}>
          Submit
        </Button>
      </form>
    </Stack>
  );
};

export default ConfigGenerator;
