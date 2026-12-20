import React, { useState } from 'react';
import {Text,SafeAreaView,View,TouchableOpacity,StyleSheet,Dimensions,StatusBar,
} from 'react-native';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');
const BUTTON_WIDTH = (SCREEN_WIDTH - 50) / 4;

export default function App() {
  const [answerValue, setAnswerValue] = useState('0');
  const [memoryValue, setMemoryValue] = useState(null);
  const [operatorValue, setOperatorValue] = useState(null);
  const [readyToReplace, setReadyToReplace] = useState(true);

  const handleNumber = (num) => {
    if (readyToReplace || answerValue === '0') {
      setReadyToReplace(false);
      return num.toString();
    }
    return answerValue + num.toString();
  };

  const calculateEquals = () => {
    const previous = parseFloat(memoryValue);
    const current = parseFloat(answerValue);
    let result = current;

    switch (operatorValue) {
      case '+':
        result = previous + current;
        break;
      case '-':
        result = previous - current;
        break;
      case 'x':
        result = previous * current;
        break;
      case '/':
        result = previous / current;
        break;
    }

    if (!isFinite(result)) return 'Error'; // e.g. division by zero
    // Trim floating point noise such as 0.1 + 0.2 = 0.30000000000000004
    return parseFloat(result.toPrecision(12)).toString();
  };

  const handleDecimal = () => {
    if (readyToReplace) {
      setReadyToReplace(false);
      return '0.';
    }
    return answerValue.includes('.') ? answerValue : answerValue + '.';
  };

  const clearAll = () => {
    setAnswerValue('0');
    setMemoryValue(null);
    setOperatorValue(null);
    setReadyToReplace(true);
  };

  const buttonPressed = (value) => {
    if (!isNaN(value)) {
      setAnswerValue(handleNumber(value));
    } else if (value === '.') {
      setAnswerValue(handleDecimal());
    } else if (value === 'C' || value === 'AC') {
      if (value === 'AC') {
        clearAll();
      } else {
        setAnswerValue('0');
        setReadyToReplace(true);
      }
    } else if (value === '+/-') {
      setAnswerValue((parseFloat(answerValue) * -1).toString());
    } else if (value === '%') {
      setAnswerValue((parseFloat(answerValue) * 0.01).toString());
    } else if (value === '=') {
      if (operatorValue !== null) {
        const result = calculateEquals();
        setAnswerValue(result);
        setMemoryValue(null);
        setOperatorValue(null);
        setReadyToReplace(true);
      }
    } else {
      if (operatorValue !== null) {
        const result = calculateEquals();
        setMemoryValue(result);
        setAnswerValue(result);
      } else {
        setMemoryValue(answerValue);
      }
      setOperatorValue(value);
      setReadyToReplace(true);
    }
  };

  const renderButton = (text, color = 'dark', flex = 1) => {
    const isActiveOperator = operatorValue === text;

    return (
      <TouchableOpacity
        style={[
          styles.button,
          color === 'light' && styles.buttonLight,
          color === 'blue' && styles.buttonBlue,
          isActiveOperator && styles.activeOperator,
          flex === 2 && styles.buttonWide,
        ]}
        onPress={() => buttonPressed(text)}
      >
        <Text style={styles.buttonText}>{text}</Text>
      </TouchableOpacity>
    );
  };

  const clearLabel = answerValue !== '0' || memoryValue || operatorValue ? 'C' : 'AC';

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <View style={styles.resultContainer}>
        <Text numberOfLines={1} adjustsFontSizeToFit style={styles.resultText}>
          {answerValue}
        </Text>
      </View>
      <View style={styles.buttonRow}>
        {renderButton(clearLabel, 'light')}
        {renderButton('+/-', 'light')}
        {renderButton('%', 'light')}
        {renderButton('/', 'blue')}
      </View>
      <View style={styles.buttonRow}>
        {renderButton('7')}
        {renderButton('8')}
        {renderButton('9')}
        {renderButton('x', 'blue')}
      </View>
      <View style={styles.buttonRow}>
        {renderButton('4')}
        {renderButton('5')}
        {renderButton('6')}
        {renderButton('-', 'blue')}
      </View>
      <View style={styles.buttonRow}>
        {renderButton('1')}
        {renderButton('2')}
        {renderButton('3')}
        {renderButton('+', 'blue')}
      </View>
      <View style={styles.buttonRow}>
        {renderButton('0', 'dark', 2)}
        {renderButton('.')}
        {renderButton('=', 'blue')}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
    justifyContent: 'flex-end',
    paddingBottom: 20,
    paddingHorizontal: 10,
  },
  resultContainer: {
    alignItems: 'flex-end',
    paddingRight: 10,
    paddingBottom: 20,
    minHeight: SCREEN_HEIGHT * 0.2,
    justifyContent: 'flex-end',
  },
  resultText: {
    fontSize: SCREEN_WIDTH * 0.15,
    color: 'white',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 6,
  },
  button: {
    backgroundColor: '#333333',
    height: BUTTON_WIDTH,
    width: BUTTON_WIDTH,
    borderRadius: BUTTON_WIDTH / 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonWide: {
    width: BUTTON_WIDTH * 2 + 10,
    alignItems: 'flex-start',
    paddingLeft: 35,
    borderRadius: BUTTON_WIDTH,
  },
  buttonText: {
    color: 'white',
    fontSize: SCREEN_WIDTH * 0.09,
  },
  buttonLight: {
    backgroundColor: '#A5A5A5',
  },
  buttonBlue: {
    backgroundColor: '#007AFF',
  },
  activeOperator: {
    backgroundColor: '#339CFF',
  },
});
