import { NavigationContainer } from '@react-navigation/native';
import React, { useEffect, useMemo, useState } from 'react';
import AppNavigatior from './src/navigations/naviagtion';
import Toast from 'react-native-toast-message';

const App = () => {

  return (
    <>
      <NavigationContainer >
        <AppNavigatior />
      </NavigationContainer>
      <Toast />
    </>
  );
};
export default App;