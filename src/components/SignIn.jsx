import { View, TextInput, Button, StyleSheet, Text } from 'react-native';
import React from 'react';
import { Formik } from 'formik';
import * as yup from 'yup';

const styles = StyleSheet.create({
  container: {
    padding: 16,
    flex: 1,
    backgroundColor: '#f6f8fa',
    paddingTop: 10
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 8,
    marginBottom: 16,
    borderRadius: 4,
  },
  inputError: {
    borderColor: '#d73a4a'
  },
  errorText: {
    color: '#d73a4a',
    marginBottom: 8
  }
});

const validationSchema = yup.object().shape({
    username: yup.string().required('Username is required'),
  password: yup.string().required('Password is required')
})

const SignIn = () => {
  const onSubmit = (values) => {
    console.log(values);
  };

  return (
    <View style={styles.container}>
      <Formik
        initialValues={{ username: '', password: '' }}
        validationSchema={validationSchema}
        onSubmit={onSubmit}
      >
        {({ handleChange, handleBlur, handleSubmit, values, touched, errors }) => (
          <View>
            <TextInput
              placeholder="Username"
              style={[
                styles.input,
                touched.username && errors.username ? styles.inputError : null,
              ]}
              onChangeText={handleChange('username')}
              onBlur={handleBlur('username')}
              value={values.username}
            />
            {touched.username && errors.username && (
              <Text style={styles.errorText}>{errors.username}</Text>
            )}

            <TextInput
              placeholder="Password"
              style={[
                styles.input,
                touched.password && errors.password ? styles.inputError : null,
              ]}
              onChangeText={handleChange('password')}
              onBlur={handleBlur('password')}
              value={values.password}
              secureTextEntry
            />
            {touched.password && errors.password && (
              <Text style={styles.errorText}>{errors.password}</Text>
            )}

            <Button title="Sign In" onPress={handleSubmit} />
          </View>
        )}
      </Formik>
    </View>
  );
};

export default SignIn;