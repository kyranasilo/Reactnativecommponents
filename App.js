import React from 'react';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';
import { StyleSheet, Text, FlatList } from 'react-native';

import ActIndicatorSample from './components/activityindicator';
import ButtonExample from './components/buttonsample';
import FlatlistExample from './components/flatlistsample';
import DisplayAnImage from './components/imagesample';
import DisplayAnImageWithStyle from './components/imagesample2';
import BackgroundSample from './components/bgimagesample';
import KeyboardAvoidingComponent from './components/keyboardavoidingsample';
import ModalExample from './components/modalsample';
import PressableExample from './components/pressable';
import RefreshControlExample from './components/refreshcontrol';
import ScrollViewExample from './components/scrollview';
import SectionListExample from './components/sectionlist';
import StatusBarExample from './components/statusbar';
import SwitchExample from './components/switch';
import TextExample from './components/text';
import TextInputExample from './components/textinput';
import TouchableExample from './components/touchable';
import TouchableOpacityExample from './components/touchableoc';
import TouchableWithoutFeedbackExample from './components/withoutfeedback';
import ViewBoxesWithColorAndText from './components/view';

export default function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>

        <FlatList
          data={[1]}       // dummy data for FlatList
          renderItem={null}
          ListHeaderComponent={
            <>
              <Text style={styles.header}>React Native Components Examples</Text>

              <ActIndicatorSample />
              <ButtonExample />
              <FlatlistExample />
              <DisplayAnImage />
              <DisplayAnImageWithStyle />
              <BackgroundSample />
              <KeyboardAvoidingComponent />
              <ModalExample />
              <PressableExample />
              <RefreshControlExample />
              <ScrollViewExample />
              <SectionListExample />
              <StatusBarExample />
              <SwitchExample />
              <TextExample />
              <TextInputExample />
              <TouchableExample />
              <TouchableOpacityExample />
              <TouchableWithoutFeedbackExample />
              <ViewBoxesWithColorAndText />
            </>
          }
        />

      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    fontSize: 20,
    textAlign: 'center',
    fontWeight: 'bold',
    marginVertical: 10,
  },
});
